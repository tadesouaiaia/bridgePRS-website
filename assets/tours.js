window.bridgeTours = {
  "gui": {
    "name": "Graphical interface",
    "file": "tour-gui.webm",
    "seconds": 147.0,
    "cues": [
      {
        "start": 0.0,
        "title": "Start the GUI",
        "text": "Open a terminal in the extracted folder. Run this command to open the graphical interface."
      },
      {
        "start": 10.0,
        "title": "Set up a run",
        "text": "Choose the full cross-ancestry pipeline. This example has one target and one base."
      },
      {
        "start": 19.0,
        "title": "Choose a folder",
        "text": "Keep the suggested output folder and select Next. Each run gets its own folder."
      },
      {
        "start": 28.0,
        "title": "Check the target",
        "text": "The target is the African study. Check the population label and the path to the reference panel."
      },
      {
        "start": 39.0,
        "title": "Check the GWAS files",
        "text": "Keep the quantitative outcome. Select one numbered file and check that all twenty-two chromosomes were found."
      },
      {
        "start": 49.0,
        "title": "Check the columns",
        "text": "Check the column names against the file header. In this example, A1 is the effect allele."
      },
      {
        "start": 59.0,
        "title": "Keep validation separate",
        "text": "Use separate samples for tuning and validation. The outcome column here is called y. Select Next."
      },
      {
        "start": 69.0,
        "title": "Add the European base",
        "text": "The European study has eighty thousand participants. Use the same quantitative outcome as the target."
      },
      {
        "start": 79.0,
        "title": "Continue with one base",
        "text": "You can add another base here. For this example, select Next."
      },
      {
        "start": 87.0,
        "title": "Choose the estimator",
        "text": "Keep automatic tuning and Bayesian ridge regression. Both studies include records for individual tuning."
      },
      {
        "start": 96.0,
        "title": "Review the settings",
        "text": "Leave effect correlations off. This example uses one core. Select Review Settings and Run."
      },
      {
        "start": 105.0,
        "title": "Review the paths",
        "text": "Check both configuration paths and read the command. You can save the files for later."
      },
      {
        "start": 115.0,
        "title": "Run the analysis",
        "text": "Select Run in Terminal. The program saves both configuration files and starts the analysis."
      },
      {
        "start": 124.0,
        "title": "Read the output",
        "text": "The final lines tell you where to find the fitted weights and scores. Use the plot command to make the report."
      },
      {
        "start": 137.0,
        "title": "Create the report",
        "text": "Run the printed command. Open the PDF in the plots folder inside your results directory."
      }
    ]
  },
  "tutorial": {
    "name": "Command-line tutorial",
    "file": "tour-tutorial.webm",
    "seconds": 105.0,
    "cues": [
      {
        "start": 0.0,
        "title": "Start the tutorial",
        "text": "Open a terminal in the extracted folder. Start the tutorial with this command."
      },
      {
        "start": 9.0,
        "title": "Follow the prompts",
        "text": "The tutorial uses the example files supplied with the program. You can type Q to quit at any prompt."
      },
      {
        "start": 21.0,
        "title": "Choose the studies",
        "text": "Press Enter for the default African target and European base. The program creates a new demo folder."
      },
      {
        "start": 32.0,
        "title": "Inspect the inputs",
        "text": "Choose one to view the base configuration, or two for the target. Here, press Enter to continue."
      },
      {
        "start": 43.0,
        "title": "Tune the base",
        "text": "Press Enter to use individual records for tuning. Review the base command and press Enter again to run it."
      },
      {
        "start": 55.0,
        "title": "Save the model",
        "text": "The fitted base model can be used again. Keep the configuration file and its model directory together."
      },
      {
        "start": 66.0,
        "title": "Choose the target model",
        "text": "Press Enter for Bayesian ridge regression, then individual tuning. Accept the default to leave effect correlations off."
      },
      {
        "start": 77.0,
        "title": "Score the target",
        "text": "The target command points to the saved base. Press Enter to run it."
      },
      {
        "start": 86.0,
        "title": "Combine the scores",
        "text": "The program fits a target score, updates the base effects, then combines the predictions."
      },
      {
        "start": 95.0,
        "title": "Find your report",
        "text": "The separate validation sample contains a thousand people. Open the summary PDF in the demo folder."
      }
    ]
  },
  "config": {
    "name": "Config files and commands",
    "file": "tour-config.webm",
    "seconds": 121.0,
    "cues": [
      {
        "start": 0.0,
        "title": "Create working copies",
        "text": "Start with two copies of the example files. Keep them in the data folder so that relative paths still work."
      },
      {
        "start": 12.0,
        "title": "Set the study and reference",
        "text": "Open the target file in a text editor. Set the population, the reference population label and the folder with the reference genotypes."
      },
      {
        "start": 25.0,
        "title": "Locate the summary statistics",
        "text": "The chromosome number goes between the prefix and suffix. Set the discovery sample size for this study."
      },
      {
        "start": 36.0,
        "title": "Set the optional inputs",
        "text": "Add the genotype prefix and separate tuning and validation files. These paths are relative to the configuration file."
      },
      {
        "start": 47.0,
        "title": "Map column names",
        "text": "Match the names in the header. The effect allele is A1, the other allele is REF. Save the target file."
      },
      {
        "start": 59.0,
        "title": "Prepare the base",
        "text": "Edit the base file in the same way. Use the European paths and sample size. This example saves validation for the target."
      },
      {
        "start": 72.0,
        "title": "Check the inputs",
        "text": "List the target first and the base second. Run a full input check before fitting the model."
      },
      {
        "start": 83.0,
        "title": "Read the checks",
        "text": "Confirm that both studies passed. Check the chromosome range and the phenotype name before continuing."
      },
      {
        "start": 93.0,
        "title": "Run the pipeline",
        "text": "Keep the same order. Run the full pipeline in a fresh output directory."
      },
      {
        "start": 102.0,
        "title": "Read the results",
        "text": "These files contain the fitted weights and individual scores. The adjusted R squared describes the validation sample."
      },
      {
        "start": 113.0,
        "title": "Make the PDF",
        "text": "Run the plotting command and open the report in the plots directory."
      }
    ]
  }
};
