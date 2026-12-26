# Machine Learning · PECICB702A · semester VII

## Which paper applies?

The [CSE (IoT) syllabus](https://www.makautexam.net/aicte_details/Syllabus/CSEIOT/sem722.pdf#page=8) matches screenshots ending 004944 and 004959, including the eight units and the AI and concept learning outcomes. The [2026–27 provisional university routine, pages 29–30](https://makautexam.net/pdf21/Provisional_Routine_Odd_Sem_2026-27_P1.pdf#page=30) maps this title and code to 7554 in programmes 309 and 314. The same code also occurs for AI&ML under programme 317 with a different UPID, 7833. The guide uses Machine Learning 7554 only. I excluded the [2022–23 paper](https://www.studocu.com/in/document/maulana-abul-kalam-azad-university-of-technology/machine-learning/machine-learning-pec-cs701e-7554-i040/146818876?origin=university-course-page) because its header only lists PEC-CS701E.

## What is on the scanned university papers?

These third-party archives carry MAKAUT exam papers. The filenames mention CS, but the headers of all three list PEC-CS701E, PEC-IT701D and **PECICB702A**, UPID 007554. Each allows 3 hours and 70 marks. Choose 10 of 12 one-mark responses, 3 of 5 five-mark answers and 3 of 5 fifteen-mark answers. Count each session once, regardless of how many mirrors carry it.

| Paper | Q2–6, in order | Q7–11, in order |
| --- | --- | --- |
| [2023–24](https://www.makaut.com/papers/btech-cse-7-sem-machine-learning-pec-cs701e-2024.pdf) | Fitting errors, pool sampling, ML and deep learning, chess and reinforcement, Naive Bayes | Confusion matrix and Bayes, sparse models and sequences and deep features, ID3, KNN, model choice and cross-validation and learning theory |
| [2024–25](https://www.makaut.com/papers/btech-cse-it-7-sem-machine-learning-pec-cs701e-2025.pdf) | Classification metrics, neural networks, Bayes, regression types, KNN | SVM and cost, clustering, ensembles, recommenders, Naive Bayes and KNN |
| [2025–26](https://www.makaut.com/papers/btech-cs-it-7-sem-machine-learning-pec-cs701e-2026.pdf) | K-means, forests, sparse models, Bayesian networks, validation | Feature selection and regression, PCA, generative mixtures and model types, collaborative filtering and factorization, bagging |

**Theory versus arithmetic.** I counted a supplied-data calculation if the question gave observations or numbers and asked for a numerical result, or explicitly referred to a given dataset. In 2023–24 Q7c and Q10c met this test (6 marks each). Q7c's car data table is missing in this archive. An unrelated signal-processing expression appears there instead. In 2024–25 the second page carries a probability exercise with a table but no clear mark or question number. Using page 2's table and unsmoothed Naive Bayes, M and H have four rows each. For the specified query the four matching-value counts are 2, 1, 1, 1 for M and 1, 4, 2, 3 for H. This yields a posterior of 12/13 for H. Page 1 asks for illustrative examples and mathematical reasoning e.g. Q4 and Q10c. In 2025–26 all five Group C questions are explanatory. None of this gives a fixed compulsory arithmetic percentage. A good theory answer can still need a formula or diagram.

**Priorities for revision, not probabilities.** Weight repeated B/C topics above isolated appearances, give extra weight to repeated 15-mark questions and use syllabus breadth to break ties. The two latest Q9/Q11 ensemble questions and both Q10 recommender questions are strong practice. Other repeat areas include KNN and Bayes (2023–24 Q7/Q10, 2024–25 Q11), K-means (2024–25 Q8, 2025–26 Q2), regression (2024–25 Q5/Q7, 2025–26 Q7), and fitting/validation (2023–24 Q2/Q11, 2025–26 Q6). Reinforcement learning appeared at least in Group A every session. HMM and association mining remain explicit syllabus topics despite their low visibility in this sample.

## Concept checks

- [CMU lecture on PAC and VC theory](https://www.cs.cmu.edu/~epxing/Class/10701-10s/Lecture/PAC-learning-3-22-2010-ann.pdf) covers the meaning of a probability guarantee and sample complexity.
- [Scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html) covers supervised models, preprocessing, metric definitions, validation, dimensionality reduction, mixture models and clustering. [Cornell bias and variance notes](https://www.cs.cornell.edu/courses/cs4780/2018fa/lectures/lecturenote12.html) give the squared-error decomposition.
- Jurafsky and Martin cover [HMM inference](https://web.stanford.edu/~jurafsky/slp3/A.pdf) and [part-of-speech labelling and CRFs](https://web.stanford.edu/~jurafsky/slp3/18.pdf).
- [Agrawal and Srikant](https://www.vldb.org/conf/1994/P487.PDF) explain Apriori pruning, [Spark's frequent pattern guide](https://spark.apache.org/docs/latest/ml-frequent-pattern-mining.html) covers FP-growth and [Google's recommender course](https://developers.google.com/machine-learning/recommendation/collaborative/matrix) covers factorization.
- All exercises are teaching examples or adaptations. The numerical sizes and grading weights of practice questions are illustrative. The guide gives no assurance of a repeat.
