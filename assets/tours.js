window.bridgeTours = {
  "gui": {
    "name": "Graphical Interface: Demo",
    "file": "tour-gui.webm",
    "seconds": 148.0,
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
        "text": "Choose the LD reference folder. The menu lists the populations it finds. Select AFR for the African target."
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
        "text": "Leave effect correlations off. Check the number of cores. Select Review Settings and Run."
      },
      {
        "start": 105.0,
        "title": "Review the paths",
        "text": "Check both configuration paths and read the command. You can save the files for later."
      },
      {
        "start": 115.0,
        "title": "Run the analysis",
        "text": "Select Run. The program saves the configs and shows progress in the window and the terminal."
      },
      {
        "start": 125.0,
        "title": "Read the results",
        "text": "These lines give the paths to your fitted weights and scores. BridgePRS creates a PDF before the run finishes."
      },
      {
        "start": 137.0,
        "title": "View the report",
        "text": "The Completed window shows where the results are saved. The report includes the validation scores and both GWAS."
      }
    ]
  },
  "tutorial": {
    "name": "Command Line: Interactive Tutorial",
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
        "text": "Press Enter for the default African target and European base. Each run gets its own folder inside tests."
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
        "text": "The separate validation sample contains a thousand people. Open the summary PDF in the run folder."
      }
    ]
  },
  "config": {
    "name": "Command Line: Example Run",
    "file": "tour-config.webm",
    "seconds": 72.0,
    "cues": [
      {
        "start": 0.0,
        "title": "Run the example",
        "text": "In the extracted folder, run the pipeline with the supplied African target first and the European base second."
      },
      {
        "start": 11.0,
        "title": "Check the studies",
        "text": "The two configs point to the supplied GWAS and reference files. The target study includes a separate validation sample."
      },
      {
        "start": 23.0,
        "title": "Follow the analysis",
        "text": "BridgePRS fits the base and target models, updates the target with the base prior and combines the scores."
      },
      {
        "start": 34.0,
        "title": "Read the results",
        "text": "The paths point to the fitted weights and scores. The score explains about five and a half percent of the variation in this example."
      },
      {
        "start": 48.0,
        "title": "Open the PDF",
        "text": "The pipeline saves your report automatically. Open the PDF at the path shown next to Summary plot."
      },
      {
        "start": 59.0,
        "title": "View the report",
        "text": "The bars compare the stages. The scatterplot shows the final score and measured outcome for each person in the validation sample."
      }
    ]
  }
};
