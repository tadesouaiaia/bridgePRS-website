"""Pin the public example files for a BridgePRS-2 release. Run only when updating the release."""
import hashlib
import json
from pathlib import Path

here = Path(__file__).resolve().parent
repo = here.parents[3] / 'software/bridgePRS-2/repo'

def required():
    yield 'qc_snplist.txt'
    for chromosome in range(1, 23):
        for suffix in ('bed', 'bim', 'fam'):
            yield f'1000G_sample/chr{chromosome}.{suffix}'
    for pop in ('AFR', 'EUR'):
        yield f'{pop.lower()}.config'
        yield f'1000G_sample/{pop}_IDs.txt'
        yield f'pop_{pop}/phenotypes/{pop}_test.dat'
        for chromosome in range(1, 23):
            yield f'pop_{pop}/sumstats/{pop}.chr{chromosome}.glm.linear.gz'
            for suffix in ('bed', 'bim', 'fam'):
                yield f'pop_{pop}/genotypes/chr{chromosome}.{suffix}'
    yield 'pop_AFR/phenotypes/AFR_valid.dat'

if __name__ == '__main__':
    files = []
    for name in required():
        raw = (repo/'data'/name).read_bytes()
        files.append(dict(name=name, size=len(raw), sha256=hashlib.sha256(raw).hexdigest()))
    meta = dict(version='2.0.13-rc4+interface.104', files=files)
    (here/'manifest.json').write_text(json.dumps(meta, indent=1) + '\n')
    print(len(files), 'files,', sum(f['size'] for f in files), 'bytes')
