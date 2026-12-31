![Screenshot](img/slim/guide_logo4.png) 

# Commands 


## Axillary Tools


BridgePRS contains a suite of tools that can be used to reformat files, create config files, and validate file types.  These 
programs can be called using the command: 

    bridgePRS tools  


### check-requirements 

To check if your system settings are compatible with bridgePRS, please type the command: 

    bridgePRS tools check-requirements 

### check-pop

To validate inputs and create a single population configuration file, a command similar to the following can be run: 

    bridgePRS tools check-pop --sumstats_prefix TARGET.SUMSTATS.txt --genotype_prefix TARGET_GENOTYPES.txt --phenotype_file TARGET_PHENOTYPES.txt --sumstats_size 100000  

This program will produce a new config file that can be used for this population. 

### check-pops

To validate inputs for two populations (base and target) and create two population configuration files, a command similar to the following can be run: 

    bridgePRS tools check-pops --sumstats_prefix BASE.SUMsTATS.txt TARGET.SUMSTATS.txt --genotype_prefix BASE_GENOTYPES.txt TARGET_GENOTYPES.txt --phenotype_file TARGET_PHENOTYPES.txt --sumstats_size 100000  

This program will produce two config files for later use. 

### reformat-sumstats

Sumstats files are not standardized and often omit information like ref/alt alleles.  For this reason bridgePRS allows you to reformat a sumstats file using 
genotype data to confirm/add information, using the following command: 

    bridgePRS tools reformat-sumstats --sumstats_prefix TARGET.SUMSTATS.txt --genotype_prefix TARGET_GENOTYPES.txt 

This program will produce a new sumstats file for this population. 

