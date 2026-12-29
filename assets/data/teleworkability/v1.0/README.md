# Occupational Teleworkability Scores — India and ISCO-08
**Jheelum Sarkar | Version 1.0 | Proposed release date: 29 December 2026**

## Scope
This initial, frozen release provides model-derived continuous occupational telework scores (0–1). Higher values indicate greater telework potential. The research motivation encompasses remote and hybrid work; these scores are not observed work-from-home rates, fractions of tasks that can be performed remotely, or estimates of the number of remote days. The original training-label definition is described in the associated paper; the suitability of these scores for explicitly part-week telework remains an empirical question.

The eight-digit scores are unchanged from the supplied research output (3,448 unique records; 0 missing scores). They match all 20 top/bottom-ranked scores in Table 3 of the current JMP at its displayed precision. The NLP values in Appendix Table B.4 do not match this release and should not be used to reconstruct it. This release is not an independently rerun or recalibrated model.

## Methods and sources
The associated paper describes supervised logistic text classification using NCO-2015 occupation titles and descriptions, trained on 250 manually labeled occupations and evaluated on a separate locked sample of 150. This release does not include the manually labeled data, model code, source descriptions, binary classifications, or threshold-dependent measures. Some raw extracted NCO titles and descriptions contain PDF layout artifacts; detailed titles are omitted pending verification against the official manual, and scores are deliberately frozen rather than recalculated.

- Associated paper: Jheelum Sarkar, *Telework exposure and female labor supply in emerging economies: Evidence from India* (working paper). https://jsrkr.github.io/assets/files/JMP_Jheelum_Sarkar.pdf
- India Directorate General of Employment, National Classification of Occupations 2015, Volume I: https://www.dge.gov.in/sites/default/files/2024-05/National_Classification_of_Occupations_Vol_I-2015.pdf
- International Labour Organization, ISCO-08 structure: https://www.ilo.org/media/42031/download

## Files and variable dictionary
### teleworkability_nco2015_v1.0 (.csv, .dta)
One row per eight-digit NCO-2015 code. Treat occupational codes as strings; maintain the decimal and all digits.

| Variable | Description |
|---|---|
| nco2015_8d | Detailed NCO code in original dotted notation (e.g. 2431.0501) |
| nco2015_6d | First six digits in dotted notation; excludes last two qualification-related digits |
| nco2015_4d | Four-digit NCO family |
| isco08_4d | Four-digit prefix if an exact code exists in the official ISCO-08 structure; blank otherwise |
| telework_score | Original continuous model score, unchanged |

### teleworkability_isco08_v1.0 (.csv, .dta)
One row for each matched ISCO-08 unit group. The NCO-2015 classification was designed to align its first four digits with ISCO-08. This release checks exact prefix membership against all 436 official ISCO-08 unit group codes. 370 of 373 distinct NCO prefixes match, covering 3,437 of 3,448 records (99.68%); three prefixes (3127, 6116, 7419) comprising 11 records are retained only in the NCO file. No alternative matches are imputed. The ISCO file covers 370 of 436 groups (84.86%); absent groups are missing, not zero. The matching is a code-level check, not an independent semantic crosswalk audit. Scores remain India-derived benchmarks, not country-specific estimates of teleworkability elsewhere.

| Variable | Description |
|---|---|
| isco08_4d | Official four-digit ISCO-08 unit group code |
| isco08_title | ILO English unit group title |
| n_nco8 | Number of contributing eight-digit NCO codes |
| n_nco6 | Number of distinct six-digit NCO codes |
| telework_score_mean | Main estimate: arithmetic mean of the eight-digit scores in the group |
| telework_score_mean_6d | Robustness estimate: mean within six-digit codes, then equal-weight mean across six-digit codes |
| telework_score_sd | Sample standard deviation across eight-digit scores; blank for singleton groups |
| telework_score_min | Minimum contributing eight-digit score |
| telework_score_max | Maximum contributing eight-digit score |

Neither mean is employment weighted. Do not interpret the aggregate as the fraction of workers or jobs actually teleworking.

## Attribution
Please cite the dataset and associated working paper when using these scores in research. Proposed dataset citation:
Sarkar, Jheelum (2026). *Occupational Teleworkability Scores: India and ISCO-08*, version 1.0. https://jsrkr.github.io/.

The owner should approve the release and applicable data-use terms before public posting. No additional license has been assigned here.

## Versioning
This version preserves the submitted scores to facilitate comparability with the associated paper. Future updates may include verified detailed titles, cleaned text and revised model results, additional country-specific estimates, and external validation. Preserve this version's files and citation when publishing updates.
