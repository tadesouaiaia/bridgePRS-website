"""BridgePRS website runner. Mount application on /api/bridgeprs and its children."""
import base64
import csv
import hashlib
import json
import math
import os
from pathlib import Path
import re
import signal
import subprocess
from tempfile import TemporaryDirectory
from threading import BoundedSemaphore

HERE = Path(__file__).resolve().parent
API = '/api/bridgeprs'
PROGRAM = Path(os.getenv('BRIDGEPRS_EXECUTABLE', str(HERE / '../../server-bin/bridgePRS-2'))).resolve()
MANIFEST = json.loads((HERE / 'manifest.json').read_text())
LIMIT = 256 * 1024**2
SLOTS = BoundedSemaphore(1)
CUSTOM = os.getenv('BRIDGEPRS_PRIVATE_RUNS') == '1'
NAME = re.compile(r'[A-Za-z0-9_][A-Za-z0-9_.-]{0,79}')
FIELDS = set(('POP LDPOP SUMSTATS_SIZE EFFECT_TYPE N_CASES N_CONTROLS SE_SCALE '
              'SSF-SNPID SSF-ALT SSF-REF SSF-BETA SSF-P SSF-CHR SSF-POS SSF-SE '
              'SSF-FREQ SSF-N SSF-CASES SSF-CONTROLS').split())
PATHS = set(('LD_PATH SNP_FILE SUMSTATS_FILE SUMSTATS_PREFIX GENOTYPE_PREFIX '
             'VALIDATION_PHENOTYPES TUNING_PHENOTYPES').split())

class Invalid(Exception):
    pass

def require(ok, message):
    if not ok:
        raise Invalid(message)

def take(stream, size):
    data = stream.read(size)
    require(len(data) == size, 'Upload incomplete. Select the folder again.')
    return data

def safe_path(value):
    require(isinstance(value, str) and 0 < len(value) <= 400 and
            all(re.fullmatch(r'[A-Za-z0-9_. -]{1,150}', x) and x not in ('.','..')
                and x == x.strip() for x in value.split('/')),
            'Use relative paths within the selected folder and simple file names.')

def config_text(cfg):
    require(isinstance(cfg, dict) and {'POP','LD_PATH','SNP_FILE','SUMSTATS_SIZE'} <= cfg.keys(),
            'Each study needs POP, LD_PATH, SNP_FILE and SUMSTATS_SIZE.')
    require(('SUMSTATS_FILE' in cfg) != ('SUMSTATS_PREFIX' in cfg), 'Choose one GWAS layout.')
    for k, v in cfg.items():
        require(isinstance(v, str), 'Invalid setting.')
        if k in PATHS:
            safe_path(v)
        elif k == 'SUMSTATS_SUFFIX':
            require(re.fullmatch(r'[A-Za-z0-9_.-]{0,80}', v), 'Invalid GWAS suffix.')
        elif k in FIELDS:
            require(re.fullmatch(r'[A-Za-z0-9_.#()+-]{1,120}', v), 'Invalid value for '+k)
        else:
            raise Invalid('Unsupported config field. Use a study config from the current release.')
    for key in ('POP','LDPOP'):
        require(re.fullmatch('[A-Za-z0-9_][A-Za-z0-9_-]{0,60}',cfg.get(key,'LD')), 'Invalid population label.')
    return ''.join(k+'='+v+'\n' for k,v in cfg.items())

def unpack(folder, stream, size, example):
    if example:
        files = MANIFEST['files']
        configs = ['afr.config','eur.config']
        trait = 'y'
    else:
        require(size > 4, 'Missing file list.')
        header = int.from_bytes(take(stream,4), 'big')
        require(0 < header <= min(size-4, 512*1024), 'Invalid file list.')
        info = json.loads(take(stream, header))
        size -= header + 4
        require(isinstance(info,dict), 'Invalid run request.')
        files = info.get('files')
        studies = info.get('studies')
        trait = info.get('trait','y')
        require(isinstance(trait,str) and NAME.fullmatch(trait), 'Invalid phenotype column.')
        require(isinstance(studies,list) and 1 <= len(studies) <= 4, 'Choose a target and up to three bases.')
        configs = []
        for i, cfg in enumerate(studies):
            name = 'study'+str(i)+'.config'
            (folder/name).write_text(config_text(cfg))
            configs.append(name)
    require(isinstance(files,list) and 0<len(files)<=1200, 'Check the number of input files.')
    for f in files:
        require(isinstance(f,dict) and type(f.get('size')) is int and 0<f['size']<=size, 'Check file sizes.')
        name = f.get('name')
        safe_path(name)
        path = folder/name
        require(not path.exists(), 'Duplicate file name.')
        path.parent.mkdir(parents=True, exist_ok=True)
        left = f['size']
        size -= left
        digest = hashlib.sha256()
        with path.open('xb') as out:
            while left:
                block = take(stream,min(left, 1024**2))
                if example:
                    digest.update(block)
                out.write(block)
                left -= len(block)
        if example:
            require(digest.hexdigest()==f['sha256'], 'The example file '+name+' differs from the release.')
    require(size==0,'File sizes do not match the request.')
    return configs, trait

def run_command(work, args):
    env = {k:v for k,v in os.environ.items() if k in ('PATH','LANG','LC_ALL','LD_LIBRARY_PATH')}
    env.update(HOME=str(work), TMPDIR=str(work), OPENBLAS_NUM_THREADS='1', OMP_NUM_THREADS='1', MKL_NUM_THREADS='1')
    with subprocess.Popen([str(PROGRAM), *args], cwd=work, env=env, stdin=subprocess.DEVNULL,
                          stdout=subprocess.PIPE, stderr=subprocess.STDOUT, start_new_session=True) as proc:
        try:
            log = proc.communicate(timeout=300)[0].decode('utf-8','replace')
        except subprocess.TimeoutExpired:
            os.killpg(proc.pid,signal.SIGKILL)
            proc.communicate()
            raise Invalid('The run exceeded five minutes. Use the desktop program for larger studies.')
    if proc.returncode:
        raise Invalid(log.strip()[-700:].replace(str(work),'run') or 'BridgePRS-2 could not fit this model.')
    return log

def fit(work, configs, trait):
    log = run_command(work,['pipeline','go','--config_files',*['data/'+x for x in configs],
                            '--phenotype',trait,'-o','fit'])
    root = work/'fit'
    outputs = []
    warnings = [s.strip() for s in log.splitlines() if 'Warning:' in s][:8]
    try:
        run_command(work,['tools','plot','fit'])
    except Invalid as exc:
        warnings.append('Report unavailable. '+str(exc))
    patterns = [('PDF report','plots/BridgePRS_plots.pdf'),
                ('Individual scores','prs-combined_*/*_weighted_combined_preds.dat'),
                ('SNP weights','prs-combined_*/*_weighted_combined_snp_weights.dat'),
                ('Model performance','prs-combined_*/*_weighted_combined_var_explained.txt'),
                ('SNP weights','*/snp_weights_weighted_model.dat'),
                ('Individual scores','validation/scores.dat'),
                ('Binary evaluation','**/binary_evaluation.tsv')]
    if len(configs)==1:
        patterns.extend([('Individual scores','prs-single_*/quantify/*_quantify_preds.dat'),
                         ('SNP weights','prs-single_*/quantify/*_quantify_snp_weights.dat'),
                         ('Model performance','prs-single_*/quantify/*_quantify_var_explained.txt')])
    scores = variants = None
    adjusted = None
    total = 0
    for label, pattern in patterns:
        for file in sorted(root.glob(pattern)):
            total += file.stat().st_size
            require(total <= 48*1024**2,'The results exceed the 48 MiB download limit. Use the desktop program.')
            content = file.read_bytes()
            if label=='Individual scores':
                scores = len(content.splitlines())-1
            if label=='SNP weights':
                variants = len(content.splitlines())-1
            if file.name.endswith('_weighted_combined_var_explained.txt'):
                for row in csv.DictReader(content.decode().splitlines()):
                    if row.get('---') == 'Weighted' and row['Est'] not in ('', 'NA'):
                        value = float(row['Est'])
                        if math.isfinite(value):
                            adjusted = value
            outputs.append(dict(label=label, name=file.name, data=base64.b64encode(content).decode()))
    require(variants and variants>0,'The program produced no final SNP weights.')
    return dict(outputs=outputs, scores=scores, variants=variants, adjusted=adjusted, warnings=warnings)

def endpoint(env, start, private=False):
    def send(status, value):
        body = json.dumps(value,allow_nan=False).encode()
        start(status,[('Content-Type','application/json'),('Content-Length',str(len(body))),
                      ('Cache-Control','no-store'),('X-Content-Type-Options','nosniff')])
        return [body]
    path, method = env.get('PATH_INFO',''),env['REQUEST_METHOD']
    if not PROGRAM.is_file() or not os.access(PROGRAM,os.X_OK):
        return send('503 Service Unavailable',dict(error='The server executable is unavailable.'))
    if method=='GET' and path==API:
        return send('200 OK',dict(**MANIFEST,private=private,limit=LIMIT))
    if method!='POST' or path not in (API+'/demo',API+'/run'):
        return send('404 Not Found',dict(error='Unknown operation.'))
    example = path.endswith('/demo')
    origin = env.get('HTTP_ORIGIN','')
    if (not example and not private) or env.get('HTTP_X_BRIDGEPRS') != '1' or (
            not origin or origin != env.get('wsgi.url_scheme','http')+'://'+env.get('HTTP_HOST','') or
            env.get('CONTENT_TYPE')!='application/octet-stream'):
        return send('403 Forbidden',dict(error='This server does not accept this run.'))
    if not SLOTS.acquire(blocking=False):
        return send('429 Too Many Requests',dict(error='Another analysis is running. Please try again shortly.'))
    try:
        size = int(env.get('CONTENT_LENGTH') or '0')
        require(0<size<=LIMIT,'Select up to 256 MiB of study files.')
        with TemporaryDirectory(prefix='bridge-web-') as scratch:
            work = Path(scratch)
            folder = work/'data'
            folder.mkdir()
            configs, trait = unpack(folder,env['wsgi.input'],size,example)
            return send('200 OK',fit(work, configs, trait))
    except Invalid as exc:
        return send('422 Unprocessable Entity',dict(error=str(exc)))
    except (ValueError,RecursionError,FileExistsError,NotADirectoryError):
        return send('400 Bad Request',dict(error='Invalid file list or configuration.'))
    except OSError:
        return send('500 Internal Server Error',dict(error='Could not run BridgePRS-2. Check server capacity and installation.'))
    finally:
        SLOTS.release()

def application(environ, start_response):
    return endpoint(environ, start_response, CUSTOM)
