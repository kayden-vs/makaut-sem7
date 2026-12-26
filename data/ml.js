window.guide.ml = {
  evidence: `**Study explanations first.** Three archived MAKAUT papers list PECICB702A, Machine Learning, UPID 007554 alongside CS and IT codes. Each allowed three hours for 70 marks. Pick 10 of 12 one-mark questions, 3 of 5 five-mark questions and 3 of 5 fifteen-mark questions. Check the instructions on your own paper.

**Practise bagging and random forests, recommenders, KNN and Naive Bayes first.** The first two families each had a long question in both 2024–25 and 2025–26. The other pair featured in both earlier papers. Next cover regression, validation, K-means and PCA. The sample is small. Keep HMM and association rules on your list even though they barely show up here.

In 2023–24 two 6-mark parts involved calculations. The 2024–25 scan includes a probability table with unclear marks. All five long questions in 2025–26 asked for explanations. Learn what each formula means, then redo the Bayes, distance, confusion matrix and least squares examples with the steps covered.`,
  sources: [
    ["MAKAUT syllabus · PECICB702A", "https://www.makautexam.net/aicte_details/Syllabus/CSEIOT/sem722.pdf#page=8", "Matches the eight modules and course outcomes in your screenshots."],
    ["MAKAUT provisional routine · 2026–27", "https://makautexam.net/pdf21/Provisional_Routine_Odd_Sem_2026-27_P1.pdf#page=30", "Machine Learning uses 7554. A different AI&ML paper reuses the code with 7833."],
    ["PECICB702A · 2025–26 paper", "https://www.makaut.com/papers/btech-cs-it-7-sem-machine-learning-pec-cs701e-2026.pdf", "Archived scan. Q7–11 cover regression, PCA, mixtures, factorization and bagging."],
    ["PECICB702A · 2024–25 paper", "https://www.makaut.com/papers/btech-cse-it-7-sem-machine-learning-pec-cs701e-2025.pdf", "Archived scan. Q7–11 include SVM, clustering, ensembles, recommenders, Bayes and KNN."],
    ["PECICB702A · 2023–24 paper", "https://www.makaut.com/papers/btech-cse-7-sem-machine-learning-pec-cs701e-2024.pdf", "Archived paper. Q7 and Q10 include numerical work. The Q7c car data table is missing from this scan."],
    ["Scikit-learn · user guide", "https://scikit-learn.org/stable/user_guide.html", "Model definitions, evaluation, preprocessing and clustering."],
    ["Carnegie Mellon · learning theory", "https://www.cs.cmu.edu/~epxing/Class/10701-10s/Lecture/PAC-learning-3-22-2010-ann.pdf", "PAC and VC dimension."],
    ["Jurafsky & Martin · Hidden Markov Models", "https://web.stanford.edu/~jurafsky/slp3/A.pdf", "Forward, backward, Viterbi and learning."],
    ["Agrawal & Srikant · Apriori", "https://www.vldb.org/conf/1994/P487.PDF", "Frequent itemsets and pruning."],
    ["Spark · pattern mining", "https://spark.apache.org/docs/latest/ml-frequent-pattern-mining.html", "Support, confidence and FP-growth."],
    ["Google · recommendation systems", "https://developers.google.com/machine-learning/recommendation/collaborative/matrix", "Matrix factorization for collaborative filtering."]
  ],
  order: [3,4,2,8,7,1,5,6],
  units: [
    {
      title: "How machines learn",
      why: "A student memorises every solved paper and fails on a new one. Models can do this too.",
      lessons: [
        ["Start with the question", `Suppose you run a campus canteen. You record the day, rain, prices and number of rolls sold. Each day is one **example** or row. The clues available before lunch are **features** (x). The answer you want, rolls sold, is the **target** (y).

A machine learning algorithm uses past examples to fit a rule, called a **model** or **hypothesis** h. Its guess is written ŷ = h(x). Learning means better performance on a task with experience. Here the task is predicting sales, experience is past days, and performance might be average absolute error in rolls.

**Artificial intelligence** includes planning, reasoning and learning. A chess program can search moves using hand-written rules. **ML** is the part of AI that learns from experience. **Deep learning** is ML using neural networks with many layers that learn representations, such as edges, then shapes, then faces.`],
        ["Which kind of learning fits?", `| Information available | Learning paradigm | Canteen example |
| Correct answers supplied | Supervised | Predict a number of rolls (regression) or sold out, yes or no (classification) |
| No target labels | Unsupervised | Group buyers by habits (clustering) or find items bought together (association) |
| A few labelled rows and many unlabelled ones | Semi-supervised | Use a few tagged reviews and many untagged ones to learn sentiment |
| Actions lead to rewards over time | Reinforcement | Learn daily order sizes to maximise long-run profit after waste |

In **reinforcement learning**, an agent sees a state, chooses an action by its policy, receives a reward and moves to the next state. It balances exploring unfamiliar moves against exploiting moves that worked. A delayed reward can make a short-term sacrifice worthwhile.

**Active learning** lets a learner ask for labels. In pool-based sampling, start with a small labelled set, train, score unlabelled examples by uncertainty, ask a human about the most informative ones, add their labels and retrain. A near 50–50 review may teach more than an obvious 99% positive one. A highly uncertain outlier may teach very little, so consider diversity too.`],
        ["Represent the idea before learning it", `**Knowledge representation** decides how to express the world. A sale can be a row of numbers, a rule like “rain AND holiday implies quiet”, or a graph linking buyers to items. Choose a representation that keeps useful relationships, handles missing facts and supports efficient reasoning. Coding tea = 1, juice = 2 and water = 3 invents an ordering. One yes/no column per drink avoids it.

**Concept learning** finds a yes/no rule from positive and negative examples. Start with a particular busy day, (Monday, dry). Another busy day is (Tuesday, dry). The simplest generalisation covering both is (?, dry), where ? allows any day. This is the idea of **Find-S**, which starts maximally specific and relaxes conditions only for positive cases. A known quiet dry day would expose a problem. Find-S ignores negatives and is vulnerable to noise. The **version space** contains all candidate rules consistent with every labelled example.

**Feature engineering** turns raw data into useful inputs. Derive weekday from a date, encode categories, fill missing values using a training statistic, or replace a skewed positive amount by its logarithm. Standardisation measures how many standard deviations from the mean a value lies.
= Standard score = (value − training mean) / training standard deviation
For 70 with mean 50 and spread 10, the result is 2. Learn these transformations from training data only. Including end-of-day revenue to predict lunch sales would leak future information.`],
        ["Generalisation, VC dimension and PAC", `**Statistical learning theory** asks when success on a sample transfers to new data. The hypothesis space H is the set of rules we allow. Empirical risk is average training loss. True risk is expected loss on fresh examples. Minimising the first alone can reward memorisation.

**VC dimension** measures the flexibility of a binary classifier family. A set of n points is **shattered** when the family can realise every one of its 2ⁿ yes/no labellings. The VC dimension is the largest n for which some such set exists.

Imagine colouring points on a line using a single interval. Points inside are positive. Two points allow all four patterns because the interval can include either, both or neither. Three ordered points cannot have positives at each end and a negative in the middle. Hence VC dimension is 2. Straight-line separators with an intercept in a plane have VC dimension 3.

**Probably Approximately Correct (PAC)** learning asks for a guarantee with enough independent examples from the same distribution. In the basic case where a perfect target rule exists in H, the probability of returning a rule with true error at most ε must be at least 1 − δ.
= ε = 0.10, δ = 0.05 → at least 95% chance of learning a rule with at most 10% true error.
“Probably” refers to which training set you happen to receive. “Approximately” allows some mistakes on fresh data. Greater flexibility or tighter guarantees generally require more examples. A shift from regular days to festival days can break the assumptions.`]
      ],
      recap: ["Predict a number, predict a label, discover groups, or learn actions.", "Features are inputs. Targets are desired outputs. A hypothesis maps one to the other.", "VC counts points with every possible labelling. PAC separates error tolerance from confidence.", "Generalisation is performance on unseen examples."],
      quiz: [
        ["What is the reward signal for?", "It gives feedback on an action or transition. The agent aims to maximise expected cumulative reward."],
        ["Which learning method asks a human to label uncertain examples?", "Active learning."],
        ["Is predicting low, medium or high sales a regression task?", "It is classification with ordered labels. Predicting a number of sales is regression."],
        ["How many labellings must be possible to shatter 3 points?", "2³ = 8."],
        ["What is the PAC confidence if δ = 0.02?", "1 − 0.02 = 0.98 or 98%."],
        ["Does more representative training data usually increase overfitting?", "No. More examples generally constrain memorisation, assuming comparable data quality and model capacity."]
      ],
      exam: [
        [5,"How could an agent learn chess when only the final result is rewarded?",`The agent sees a board position as its state and selects a legal move as its action. Its policy gives the choice of move for each state. In self-play, it can earn +1 for a win, 0 for a draw and −1 for a loss.

Over repeated games, it updates estimates of which moves lead to good future outcomes. This assigns credit to earlier moves even when most immediate rewards are zero. Exploring new moves avoids getting stuck with a poor strategy. Exploiting high-value moves improves play. Evaluate against a fixed opponent using win rate.`,"Reinforcement learning appeared in all three Group A sections and 2023–24 Q5."],
        [5,"How do VC dimension and PAC learning relate to generalisation?",`Generalisation means predicting well on new samples from the same population. Training loss alone may underestimate future loss if a model can memorise training labels.

VC dimension measures capacity by the largest set for which all binary labellings can be realised. For a single interval on a line it is two, since a positive–negative–positive sequence cannot be selected. PAC learning asks that, with probability at least 1 − δ over the training sample, a learned rule has true error at most ε in the realisable case. More flexible rule families generally need more data for the same guarantee.`,"Module 1 names both concepts. Statistical learning theory appeared in 2023–24 Q11."],
        [5,"Describe pool-based active learning and distinguish it from semi-supervised learning.",`A pool contains many unlabelled cases and a small seed set has labels. Fit a model on the seed set, rank pool cases by informativeness, query a human for the most useful labels and retrain. Stop at a budget or a validation target. For example, a spam filter can ask about messages close to its decision boundary.

Semi-supervised learning uses patterns in the unlabelled examples themselves, for example by creating temporary labels for very confident predictions. Active learning decides which new labels to purchase. The methods can be combined.`,"2023–24 Q3 and a related one-mark topic in 2024–25."]
      ]
    },
    {
      title: "Data handling and neural networks",
      why: "A fraud detector gets 99% accuracy by never raising an alarm. What went wrong?",
      lessons: [
        ["Keep the clues that help", `A model guessing roll sales needs the weekday. A random receipt number may just tempt it to memorise. **Feature selection** keeps useful original columns, which saves time and makes explanations easier.

| Method | How it works | Trade-off |
| Filter | Rank by a statistic before fitting, such as correlation with sales or chi-square for categories | Fast, can miss combinations |
| Wrapper | Try subsets with a model, e.g. start empty and add the feature with the best validation improvement | Captures interactions, many fits |
| Embedded | Select during fitting, e.g. LASSO sets some coefficients to zero | Efficient, depends on the model |

Check relevance, redundancy, missing values, reliability, cost and availability at prediction time. Repeat selection inside each training fold so validation stays honest.`],
        ["Why too many dimensions can hurt", `Imagine dividing each feature into just ten ranges. One feature creates 10 boxes, two create 100 and six create a million. With 500 observations most boxes are empty. In high dimensions, neighbours can become far away and distances may become less distinctive. This **curse of dimensionality** hurts KNN, increases computation and makes chance patterns easier to fit.

**Dimensionality reduction** reduces the number of inputs. Selection keeps some original columns. Extraction creates new ones. **Principal component analysis (PCA)** is extraction. Think of photographing a diagonal line of points. Along its length you see almost all the spread. Across its width you see little.

1. Centre each column by subtracting its mean. Standardise first if units should carry comparable weight.
2. Calculate the covariance matrix. It describes which features move together.
3. Its eigenvectors give perpendicular directions. Their eigenvalues measure variance along those directions. Sort largest first.
4. Keep the top k directions and project each centred row onto them. Fit on training rows and reuse those directions at test time.

If eigenvalues are 8, 1 and 1, the first component retains 8/10 = 80% of variance, the first two 90%. The percentage measures spread. A tiny-variance direction could still distinguish classes. Ordinary PCA is linear and cannot unfold a curved spiral. Kernel PCA can express nonlinear structure.`],
        ["Imbalance, outliers and missing values", `If 1 of 100 transactions is fraudulent, a model that says “legitimate” every time scores 99% accuracy and catches zero frauds. That is **class imbalance**. Count missed cases and false alarms separately. Track recall, precision, F1 and the precision–recall curve.

- Use stratified splits to preserve class proportions where appropriate. Keep evaluation representative.
- In training only, undersample the common class, oversample the rare one or use SMOTE to interpolate between nearby minority points. Synthetic points can be misleading near class boundaries.
- Give expensive mistakes a higher loss or adjust the decision threshold on validation data.

An **outlier** is an unusual observation. For a numeric column, find the lower and upper quartiles Q1 and Q3. The interquartile range IQR is the middle half's width.
= Flag values below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR.
With Q1 = 10 and Q3 = 18, the width is 8. The fences are −2 and 30. A value of 40 deserves inspection. Correct recording errors, retain meaningful rare events and consider robust summaries like the median. For several features, an isolation forest flags points separated by few random splits.

For missing values, check why they are missing. Use a training median for skewed numeric data or a frequent category for nominal data, and consider a missingness indicator.`],
        ["A neural network by hand", `A neuron gives each input a weight, adds a bias to shift the total, then passes it through an activation function. A hidden layer combines clues. The output layer turns the result into a prediction.

\`\`\`
price  ─┬─→ hidden 1 ─┐
        ╳             ├→ output → loss
rain   ─┴─→ hidden 2 ─┘
     ← gradients travel back
\`\`\`

= z = weight₁ × input₁ + weight₂ × input₂ + bias
For inputs 2 and 3, weights 0.5 and −1, bias 1, z = 1 − 3 + 1 = −1. **ReLU** keeps positive values and maps negatives to 0, so its output is 0. **Sigmoid** squeezes any score into 0 to 1 for a binary probability. **Softmax** gives probabilities summing to 1 across competing classes. A linear output can predict sales.

Without nonlinear activations, stacking linear layers would still give a linear rule. Nonlinearity lets a network learn more complex relationships. In images, successive layers might detect edges, patterns and objects. This is **representation learning**.`],
        ["Backpropagation without the panic", `The loss measures how wrong a prediction is. A gradient tells us how loss would change for a small increase in a weight. If positive, reduce that weight. **Backpropagation** uses the chain rule to compute all those gradients from output back through the hidden layers. An optimiser such as gradient descent uses them to change the weights.

### One update with one weight
Take one linear neuron with input x = 2, target y = 6, weight w = 2 and no bias.
1. **Forward.** Predict ŷ = wx = 4. The error ŷ − y is −2.
2. **Loss.** Half the squared error is ½ × (−2)² = 2.
3. **Backward.** The loss changes with the prediction by −2. The prediction changes with w by x = 2. Multiply along this chain for a gradient of −4.
4. **Update.** With learning rate 0.1, new w = 2 − 0.1 × (−4) = 2.4.
5. **Check.** The new prediction is 4.8, closer to 6. The loss is now 0.72.

With hidden layers, each neuron sums the gradients arriving through its outgoing weights and multiplies by its activation slope. Each incoming weight's gradient is that local signal times the input on its connection. Repeat on batches. An epoch is a complete training pass. A very high learning rate can overshoot. **Dropout** randomly disables a fraction of units during training to reduce reliance on particular units. Early stopping ends training when validation performance stops improving.`]
      ],
      recap: ["Filter scores, wrapper tries, embedded learns.", "PCA rotates to directions of high variance. Selection keeps named features.", "Resample training folds only. Check minority recall.", "Forward predicts, loss measures, backward finds gradients, optimiser updates."],
      quiz: [
        ["How much variance do components 1 and 2 keep if eigenvalues are 6, 3 and 1?", "(6 + 3) / (6 + 3 + 1) = 90%."],
        ["What is the benefit of dropout?", "It reduces co-dependence between units during training and can reduce overfitting."],
        ["What does a positive gradient mean for gradient descent?", "Decrease the weight by learning rate × gradient."],
        ["What is the difference between feature extraction and selection?", "Extraction constructs new features. Selection keeps a subset of existing features."],
        ["If every case is labelled negative, what is recall for a present positive class?", "Zero. No actual positives are found."],
        ["What do a linear regression model and a dense neuron share?", "Both form a weighted sum with a possible bias. A neuron can then apply a nonlinear activation."]
      ],
      exam: [
        [15,"Explain feature reduction, the curse of dimensionality and how PCA chooses components. Where can PCA fail?",`### Why reduce features?
Each input is a dimension. Removing irrelevant or redundant dimensions lowers storage and computation, can simplify visualisation and can improve generalisation. Filters rank by statistics, wrappers evaluate feature subsets with a chosen learner, and embedded methods such as LASSO select during fitting. PCA instead extracts combinations of existing features.

### Why dimensions matter
With ten intervals per dimension, d dimensions produce 10ᵈ cells. A fixed sample becomes sparse, distances can concentrate and nearest neighbours may cease to be informative. Extra noisy coordinates also create chances for accidental fits. Check feature cost, usefulness and validation performance.

### PCA procedure
Centre data and scale when units differ significantly. Compute the covariance matrix. Find its eigenvectors and eigenvalues. The first principal direction maximises projected variance. Each next direction captures the largest remaining variance perpendicular to the earlier ones. Order by decreasing eigenvalue. Retain k directions and project the centred rows onto them.

For eigenvalues 7, 2, 1 the top two retain (7 + 2)/10 = 90% of the spread. This can compress correlated measurements. Components can be hard to interpret. PCA ignores labels and can discard a predictive low-variance feature. Its linear projection cannot unfold a curved pattern. Compare with kernel PCA when nonlinearity matters and evaluate on unseen examples.`,"2025–26 Q7a and Q8. PCA also appeared in 2024–25 Group A."],
        [5,"How does a neural network learn, and how does deep learning differ from traditional ML?",`Input features pass through weighted connections, biases and nonlinear activations to produce a prediction. Compare it with the target using a loss. Backpropagate gradients by the chain rule and take a small step opposite each gradient. Repeat across training batches and monitor validation error.

Deep learning is a subset of ML. A traditional image classifier might use hand-designed edge counts. A deep network can learn edges and higher-level shapes together. Deep models often need more examples and computation, while a small tree can be easier to train and explain. A practical use is recognising handwritten digits.`,"2023–24 Q4 and Q8c, 2024–25 Q3."],
        [5,"Design a training process for 1% fraud and unusually large payments.",`Create separate training, validation and test sets while keeping the real fraud rate in evaluation. Use chronological splits for future transactions. Fit imputation, scaling and outlier rules on training data. Investigate extreme payments because large amounts may indicate real fraud. Correct errors only after checking.

Weight fraud errors more heavily or resample training data. Select the alarm threshold on validation cases using the cost of missed fraud and false alarms. Report precision, recall, F1 and a confusion matrix on untouched transactions. Predicting all cases legitimate already gives 99% accuracy, so accuracy alone hides failure.`,"Module 2 application combining imbalance and outlier detection."]
      ]
    },
    {
      title: "Models and evaluation",
      why: "Learn to choose a model, explain its decision and check the mistakes it makes.",
      lessons: [
        ["Regression and the best line", `**Regression** predicts a number. If a canteen sells roughly ten extra rolls for each event, a straight line may fit. A residual is actual minus predicted. **Least squares** chooses the line with the smallest sum of squared residuals. Squaring stops opposite errors cancelling and makes large misses costly.

= ŷ = a + bx
Here a is the intercept, the prediction at x = 0. The slope b tells how much ŷ changes for one more unit of x.

### Fit a line to (1, 2), (2, 3), (3, 7)
Average x is 2 and average y is 4. Measure how far each value lies from its average.

| x | y | x − 2 | y − 4 | Multiply differences | Square x difference |
| 1 | 2 | −1 | −2 | 2 | 1 |
| 2 | 3 | 0 | −1 | 0 | 0 |
| 3 | 7 | 1 | 3 | 3 | 1 |
| Total | | | | 5 | 2 |

1. Divide the product total by the squared x total. Slope b = 5/2 = 2.5.
2. Make the line pass through the averages. Intercept a = 4 − 2.5 × 2 = −1.
3. Write ŷ = −1 + 2.5x. At x = 4, predict 9. This is beyond the observed range, so be cautious.
4. For x = 1, 2, 3 the predictions are 1.5, 4 and 6.5. Residuals are 0.5, −1 and 0.5.

**Multiple linear regression** uses several inputs. If predicted sales = 20 + 10 × events − 4 × rain, with rain coded 0 or 1, two events on a rainy day predict 36. The rain coefficient means four fewer predicted sales at the same event count. Association alone cannot establish causation.`],
        ["Cost, regularisation and classification", `A **loss** penalises one prediction. A **cost** aggregates losses and may include a complexity penalty. For the three residuals 0.5, −1 and 0.5 above, the squared-error total is 1.5.

| Measure | Meaning | Example |
| MAE | Average absolute error, in target units | (0.5 + 1 + 0.5)/3 = 0.67 |
| MSE | Average squared error | 1.5/3 = 0.5 |
| RMSE | Square root of MSE, back in target units | √0.5 ≈ 0.71 |
| R² | 1 minus squared-error total divided by that of the mean predictor | 1 − 1.5/(4 + 1 + 9) ≈ 0.893 |

**Regularisation** discourages overly large coefficients. First make feature scales comparable. Leave the intercept unpenalised in the usual formulation. Choose penalty strength λ by validation.
- **Ridge (L2)** adds λ × sum of squared coefficients to the loss. It shrinks coefficients smoothly and usually keeps them nonzero.
- **LASSO (L1)** adds λ × sum of absolute coefficients. The sharp corner at zero can drive some exactly to zero. This gives **sparse modelling**, where a few features carry the prediction. With highly correlated inputs, the selected one may change across samples.
- Large λ can erase useful signals and underfit. For coefficients 3 and −4 the L1 total is 7 and the L2 squared total is 25 before multiplying by λ.

**Logistic regression** predicts class probabilities. For binary classification the linear score z goes into the sigmoid, p = 1/(1 + e⁻ᶻ). At z = 0 the probability is 0.5. A threshold turns it into a class. Use cross-entropy loss, which strongly penalises confident mistakes, for tasks such as spam detection or subscription cancellation. A sales count calls for regression, while “will it sell out?” calls for classification.`],
        ["K-nearest neighbours in four moves", `**KNN** stores labelled training examples. A new point asks its k nearest neighbours to vote. This is **lazy** learning because most work happens at prediction time. It is **non-parametric** because its representation can grow with the training set. The chosen k is still a hyperparameter.

### Find the label of (2, 2) with k = 3
1. Assume features are already on comparable scales. Compute the two coordinate gaps to each training point.
2. Square each gap, add, then take the square root. This is Euclidean distance.
3. Sort smallest first. Compare squared distances directly if only the ranking matters.
4. Count votes in the first three rows.

| Point | Label | Squared distance | Distance |
| (2, 3) | A | 0² + 1² = 1 | 1 |
| (1, 1) | B | 1² + 1² = 2 | 1.41 |
| (4, 2) | A | 2² + 0² = 4 | 2 |
| (5, 6) | B | 3² + 4² = 25 | 5 |

A wins 2 to 1. For KNN regression average the neighbours' numeric targets instead.

**Distance changes the vote.** For gaps (3, 4), Euclidean gives 5 while Manhattan adds absolute gaps and gives 7. For gaps (6, 0) both give 6. So the closer point reverses. Cosine distance compares directions, useful for word vectors. Standardise features so an amount in rupees cannot overwhelm a day count by scale alone.

A small k is sensitive to noise. A large k can hide local structure or favour the majority class. Try several k values by cross-validation. Odd k reduces two-class vote ties. The method handles irregular boundaries and adapts easily to added examples, but storage, search time and irrelevant features can be costly.`],
        ["Bayes and Naive Bayes", `**Conditional probability** restricts the denominator. P(spam given offer) means “of messages containing offer, what fraction are spam?” P(offer given spam) starts from a different pile.

= P(A given B) = P(A and B) / P(B)
Bayes’ rule reverses the condition.
= P(A given B) = P(B given A) × P(A) / P(B)
Of 100 emails, 20 are spam. Of those 20, 12 contain “offer”. Of the 80 ordinary messages, 18 contain it. So P(offer given spam) = 12/20 and P(offer) = 30/100. A message with “offer” has spam probability (12/20 × 20/100) / (30/100) = 12/30 = 40%. The base rate 20% is the **prior**. The updated 40% is the **posterior**. Notice that 60% of spam contains “offer”, yet only 40% of messages with “offer” are spam.

### A two-feature classifier
Suppose a training set gives these counts.

| Class | Total | Has offer | Has link |
| Spam | 4 | 3 | 4 |
| Ordinary | 6 | 1 | 2 |

Classify an email containing both. **Naive Bayes** assumes the features are conditionally independent once the class is given. This lets us multiply their separate probabilities within a class.
1. Spam score = 4/10 × 3/4 × 4/4 = 0.30.
2. Ordinary score = 6/10 × 1/6 × 2/6 ≈ 0.0333.
3. Choose spam because 0.30 is larger. We omitted the common denominator.
4. For a probability, divide by the sum. Spam posterior = 0.30/(0.30 + 0.0333…) = 0.90.

For a “no link” feature use the count without links. A zero count can wipe out a whole product. **Laplace smoothing** adds one to each possible value count. With 4 spam messages and two link values, a missing value count of 0 becomes (0 + 1)/(4 + 2) = 1/6. Correlated clues may cause overconfidence.

### Try the 2024–25 probability table
Page 2 of the archived paper gives eight observations. Its numbering is unclear. Here is a Naive Bayes solution using the counts for a green, tall, two-legged case with no smell. Each column counts how many examples within that species match just that feature.

| Species | Total | Green | Two legs | Tall | No smell |
| M | 4 | 2 | 1 | 1 | 1 |
| H | 4 | 1 | 4 | 2 | 3 |

- M score = 4/8 × 2/4 × 1/4 × 1/4 × 1/4 = 1/256.
- H score = 4/8 × 1/4 × 4/4 × 2/4 × 3/4 = 3/64 = 12/256.
- The common denominator cancels. H has 12 shares and M has 1, so P(H given the clues) = 12/13 ≈ 92.3% and P(M given the clues) = 1/13 ≈ 7.7%. Predict H using unsmoothed counts.

> Denominator trick. Priors divide by all rows. Likelihoods divide by rows in that class. Posteriors divide each score by the sum of scores.`],
        ["ID3 decision trees", `A tree asks one question at a time. The **root** is the first question, a branch represents an answer and a **leaf** gives a prediction. ID3 selects the feature with the greatest information gain.

**Entropy** measures class uncertainty. A pure group has entropy 0. A half-half binary group has entropy 1 bit.
= H = − sum of p × log₂(p) over classes, skipping zero terms
= Gain = parent entropy − weighted average child entropy

### Six orders, three late and three on time
The parent is half-half, so H = 1. Splitting by rain creates two groups of three, one all late and one all on time. Weighted child entropy = (3/6) × 0 + (3/6) × 0 = 0. Gain = 1 bit.

Splitting by payment gives four cash orders, two late, and two card orders, one late. Both groups stay half-half. Weighted entropy = (4/6) × 1 + (2/6) × 1 = 1. Gain = 0. Ask about rain first.

For a less tidy split of three positives and one negative, use −0.75 × log₂(0.75) − 0.25 × log₂(0.25) ≈ 0.811 bits. If needed, obtain log₂(x) by dividing log(x) by log(2).

Recurse on each branch using remaining features. Stop when pure, out of useful features or at a chosen limit. Use the majority class when needed and the parent's majority for a missing branch. Information gain can favour identifiers with many values. Limit depth or prune unreliable branches to improve generalisation.`],
        ["SVM and decision surfaces", `Imagine separating two groups of dots with a road. Many centre lines may separate them. A **support vector machine (SVM)** prefers a line leaving the widest clear road between the classes.

\`\`\`
A  A  a    |    b  B  B
 A  A a    |    b    B
      ↑    ↑    ↑
   support | support
        boundary
\`\`\`

The **hyperplane** is the decision boundary, a line in two dimensions or plane in three. A linear score w·x + b adds weighted inputs and a bias. Its sign picks the class and zero marks the boundary. **Support vectors** are training points that determine the boundary, typically at the edge of the margin or inside it for soft margins. In the usual scaling, the gap between the two supporting planes is 2 divided by the length of w.

A hard margin demands perfect separation. A soft margin allows some violations. Larger C penalises violations more heavily. A linear SVM is useful for approximately linearly separable data. A kernel, such as a polynomial or radial basis function (RBF), evaluates similarities corresponding to a richer feature space, allowing curved boundaries in the original space.

**Statistical decision theory** asks what a mistake costs. A discriminant function gives each class a score g(x). Choose the largest score. Where the leading scores tie lies a decision surface. With equally costly errors use the largest posterior probability. With unequal costs minimise expected loss.

If fraud probability is 0.2, missing fraud costs 100 and falsely flagging an honest sale costs 5, then ignoring costs 0.2 × 100 = 20 on average. Flagging costs 0.8 × 5 = 4. With correct decisions free, flag it even though fraud is less likely.`],
        ["Confusion matrix to F1 and AUC", `An alarm that flags everything never misses a fraud. It also annoys almost everyone. We need two questions. **Precision** asks how often an alarm is right. **Recall** asks how much actual fraud we caught.

| Actual outcome | Predicted fraud | Predicted honest |
| Fraud | TP = 8 | FN = 2 |
| Honest | FP = 4 | TN = 86 |

**False positive** means a false alarm. **False negative** means a missed case. “Positive” always refers to the chosen target class.
- Accuracy = (TP + TN) / total = 94/100 = 94%.
- Precision = TP / (TP + FP) = 8/12 ≈ 66.7%.
- Recall or sensitivity = TP / (TP + FN) = 8/10 = 80%.
- F1 is the harmonic mean of precision and recall. Use counts to avoid rounding.
= F1 = 2 × TP / (2 × TP + FP + FN) = 16/22 ≈ 72.7%
- Specificity = TN / (TN + FP) = 86/90 ≈ 95.6%.
- False positive rate = FP / (FP + TN) = 4/90 ≈ 4.4%.

As the threshold drops, more transactions trigger alarms. Recall and false positive rate cannot decrease on a fixed set. The **ROC curve** plots false positive rate horizontally and true positive rate (recall) vertically over thresholds. **AUC** is the area under it. It measures how often a randomly chosen positive ranks above a negative, counting ties as half. A perfect ranking gives 1. Random ranking averages 0.5. For rare positives the precision–recall curve makes false alarms easier to notice.

### Tiny AUC calculation
Two positives score 0.9 and 0.4. Two negatives score 0.6 and 0.1. The first positive beats both negatives. The second beats one. Out of four possible pairs, three are correct, so AUC = 0.75.`],
        ["Training, testing and cross-validation", `A **parameter** is learned during training, such as a weight. A **hyperparameter** controls learning, such as k in KNN or tree depth.

1. Reserve a final test set. Train on training rows, choose settings using validation rows and test the chosen model once.
2. For k-fold cross-validation, divide the development data into k folds. Hold out one fold for validation, fit on the other k − 1 and rotate until every fold has been held out.
3. With 100 development rows and 5 folds, each round fits 80 rows and validates on 20. Scores 80, 85, 75, 90 and 80% average to 82%. Compare competing models on the same folds.
4. Refit the chosen setup on all development data. Evaluate on the untouched test set.

Stratify classification folds to preserve class proportions where appropriate. Keep records from the same person together if predicting for new people. For time series, train on earlier observations and validate later. Fit scaling, imputation, feature selection and resampling within each training fold. Otherwise validation information leaks into learning.

> Cross-validation helps detect overfitting and choose a better model. The act of measuring error cannot repair a model by itself.`]
      ],
      recap: ["KNN votes by distance. Naive Bayes multiplies class-conditional likelihoods by a prior.", "ID3 asks the question giving the largest drop in entropy. SVM maximises the margin.", "Precision starts at predicted positives. Recall starts at real positives.", "L1 can remove features. L2 shrinks weights. Validation chooses the strength.", "Least squares minimises squared misses. Logistic regression estimates class probability."],
      quiz: [
        ["Two points are (3, 2) and (4, 1). What is their Euclidean distance?", "√[(4 − 3)² + (1 − 2)²] = √2 ≈ 1.414."],
        ["For TP = 6, FP = 2 and FN = 4, find precision, recall and F1.", "6/8 = 75%, 6/10 = 60% and 12/(12 + 2 + 4) ≈ 66.7%."],
        ["Why does Naive Bayes multiply probabilities?", "It assumes feature values are independent conditional on the class. It also multiplies by the class prior."],
        ["A parent has entropy 1. Equal children have entropy 0 and 1. What is the gain?", "1 − (0.5 × 0 + 0.5 × 1) = 0.5 bits."],
        ["Which SVM points determine the margin?", "Support vectors."],
        ["What does LASSO stand for?", "Least Absolute Shrinkage and Selection Operator."],
        ["A 5-fold procedure uses 200 development cases. How many train each round?", "160 train and 40 validate. The final test set is separate."],
        ["What does an ROC AUC of 0.8 mean?", "A random positive outranks a random negative in about 80% of pairs, counting ties as half. It does not specify accuracy."]
      ],
      exam: [
        [15,"Explain Naive Bayes and KNN. Show how each predicts a class with a small example.",`### Naive Bayes
This probabilistic classifier uses Bayes’ theorem to estimate the class given observed features. Estimate the fraction of training rows in each class as its prior. Within each class, estimate how often each feature value occurs. The naive assumption is conditional independence of features within a class. Thus one may multiply the separate likelihoods.

= Class score = prior × likelihood of feature 1 × likelihood of feature 2 × …
Choose the highest score. Divide each score by the sum to get posterior probabilities.

Suppose both classes are equally common. For class A the two observed features have probabilities 0.8 and 0.5, for B both have probability 0.2. The scores are 0.2 and 0.02. Predict A with posterior 0.2/0.22 ≈ 0.909. Smoothing prevents unseen values from making products zero. The method is fast for text but correlated clues can distort estimates.

### K-nearest neighbours
KNN stores labelled examples and decides from a local vote. Standardise differently scaled features and select k by validation. Compute distances from the query to training cases, sort and keep the k closest. Return the majority class or weight votes by closeness.

For a one-dimensional query 5, take training points 4(A), 7(B), 2(A), 10(B). Absolute distances are 1, 2, 3, 5 respectively. At k = 3 the nearest labels A, B, A give A. Small k can follow noisy examples. Large k can hide local patterns. KNN adapts to irregular boundaries without fitting a fixed parametric form, at the cost of memory and slower prediction. Unlike Naive Bayes it depends directly on a meaningful distance.`,"2024–25 Q11 joined both methods. 2023–24 Q7 and Q10 tested them separately."],
        [15,"A detector gives TP = 30, TN = 50, FP = 10 and FN = 10. Explain its errors, evaluate it and show how Bayes relates to precision.",`### Errors and consequences
| Actual | Alarm | No alarm |
| Fraud | 30 | 10 |
| Genuine | 10 | 50 |

The diagonal counts correct decisions. The 10 false positives inconvenience genuine users. The 10 false negatives let fraud through. A confusion matrix shows which mistake causes the loss. Accuracy alone merges them.

### Calculate and interpret
- Accuracy = (30 + 50)/100 = 80%.
- Precision = 30/(30 + 10) = 75%. One in four alarms is false.
- Recall = 30/(30 + 10) = 75%. One quarter of fraud is missed.
- F1 = 60/(60 + 10 + 10) = 75%.
- False positive rate = 10/(50 + 10) ≈ 16.7%. The denominator here is actual genuine cases.

### Reverse the condition using Bayes
Prior fraud probability is 40/100. An alarm occurs for 30/40 frauds and for 40/100 total cases. So P(fraud given alarm) = P(alarm given fraud) × P(fraud) / P(alarm) = 0.75 × 0.4 / 0.4 = 0.75. This is precision. Precision and recall happen to be equal in this example.

If a missed fraud costs far more than a manual check, consider lowering the threshold and evaluating the new confusion matrix on validation data. One matrix gives a single ROC operating point. A full ROC curve needs scores at many thresholds.`,"Adapted from 2023–24 Q7 and 2024–25 Q2/Q4. Practice numbers are original."],
        [15,"Build a decision tree using ID3 for eight equal-class examples. Feature X splits them into pure groups. Feature Y gives two 3-to-1 groups of opposite majorities. Explain the choice.",`### Principle
ID3 is a supervised, greedy decision tree algorithm. An internal node tests a feature, branches represent outcomes and leaves predict classes. Entropy measures uncertainty. Information gain measures the reduction in uncertainty after testing a feature.

= H = − sum of p × log₂(p)
= Gain = H(parent) − sum of (child size / parent size) × H(child)

### Choose the root
Four positives and four negatives give H(parent) = −2 × 0.5 × log₂(0.5) = 1 bit. For X, both children have entropy 0. Gain is 1 − 0 = 1 bit.

For Y, a 3-to-1 child has entropy −0.75 × log₂(0.75) − 0.25 × log₂(0.25) ≈ 0.811. Reversing the class counts has the same entropy. The weighted average is ½ × 0.811 + ½ × 0.811 = 0.811. Y gains only 0.189 bits.

\`\`\`
       X?
      ↙  ↘
 value 1  value 2
    +        −
\`\`\`
Here value 1 denotes the all-positive branch. Both leaves are pure, so stop.

### General procedure
On an impure branch recalculate gain on the remaining features and repeat the largest-gain split. With no remaining attributes predict the local majority. Use a parent majority for an empty branch. Greedy splitting is interpretable, but can overfit and favour high-cardinality fields. Check depth or pruning on validation data.`,"2023–24 Q9 was dedicated to ID3, entropy and gain."],
        [15,"Explain a support vector machine, compare linear and nonlinear separation and explain least squares cost in regression.",`### Maximum margin classification
An SVM uses training examples with class labels to learn a separating hyperplane. For a linear classifier its equation is w·x + b = 0. Points with scores of opposite signs receive opposite classes. Many lines may separate two groups. SVM chooses one with the largest possible margin under the constraints.

The closest training points on the supporting planes are support vectors in a hard-margin model. In conventional scaling the planes have scores +1 and −1. The gap is 2 divided by the length of w. Draw three parallel lines, mark support points on both outer lines and label the middle decision boundary. A soft-margin SVM permits violations while C controls their penalty.

### Boundary choice
A straight line works for two well-separated clouds. Concentric circles need a curved boundary. A polynomial or RBF kernel implicitly compares transformed features, allowing linear separation in a richer space. Nonlinear kernels demand more care in tuning and scaling.

### Cost of a regression line
Regression aims to predict a continuous value. For each row take the observed value minus the predicted value. Sum the squares of those residuals and divide by the number of rows for mean squared error. For errors 1, −1 and 2, MSE = (1 + 1 + 4)/3 = 2. Least squares chooses the intercept and slopes that minimise this cost. Large errors receive extra weight, so outliers can pull the line.`,"2024–25 Q7 combined these topics."],
        [5,"Compare linear and logistic regression and give examples of each.",`| Aspect | Linear | Binary logistic |
| Target | Numeric amount | Two classes |
| Output | Weighted sum plus intercept | Sigmoid of that sum, a probability |
| Training | Often least squares | Often binary cross-entropy |
| Decision | Use the estimated number | Apply a probability threshold |
| Examples | House price, daily sales amount | Spam detection, customer churn |

Both learn coefficients from labelled examples. In linear regression a coefficient changes the predicted amount for a one-unit increase in a feature, holding others fixed. In logistic regression it changes the log odds.`,"2024–25 Q5 and 2025–26 Q7."],
        [5,"Explain sparse estimation. How does L1 differ from L2 regularisation?",`Sparse estimation learns a model with many zero coefficients. It can discard unhelpful features in data such as word counts and improve interpretability. Ordinary least squares minimises squared error without encouraging zeros.

LASSO adds λ times the sum of absolute coefficient values to the fitting loss. A small effect may be eliminated because of the penalty's corner at zero. Ridge adds λ times the sum of squared coefficients instead, usually shrinking weights without removing them. Standardise inputs and choose λ by cross-validation. Excessive shrinkage can underfit.`,"2023–24 Q8a and 2025–26 Q4."],
        [5,"How can a distance metric change a KNN prediction?",`Euclidean distance is the square root of the sum of squared coordinate differences. Manhattan distance adds absolute differences. With query (0, 0), point A(3, 4) and point B(6, 0), Euclidean distances are 5 and 6. At k = 1, A wins. Manhattan distances are 7 and 6, so B wins.

A large-unit feature can dominate both measures. Standardise where appropriate. Cosine distance is useful if direction matters more than magnitude, as with word frequency vectors. Pick the metric and k by validation to match the task.`,"2024–25 Q6 and 2023–24 Q10."]
      ]
    },
    {
      title: "Model selection, ensembles and inference",
      why: "If nine people copy the same wrong answer, a majority vote will still be wrong. Diversity matters.",
      lessons: [
        ["Diagnose before you change a model", `**Model selection** picks a candidate and settings on validation data. **Assessment** estimates performance on fresh examples, typically with a held-out test. **Inference** can mean applying the trained model to a new case, or drawing conclusions about unknown parameters and their uncertainty from data.

| Training error | Validation error | Likely problem | Useful action |
| High | High | Underfitting, often high bias | Richer features, more flexible model, weaker penalty |
| Low | Much higher | Overfitting, often high variance | More representative data, regularise, prune, stop early or average models |
| Low | Similarly low | Promising fit | Check leakage and evaluate on test set |

**Bias** is systematic error in the average prediction over repeated training samples. **Variance** measures how much the prediction changes between samples. A straight line may miss the same curve every time. A deep tree may change its branches completely after a few rows change. Under squared loss the expected prediction error decomposes into bias² + variance + irreducible noise.

For labelled numerical targets compare regressors by MAE or RMSE. For classes compare classifiers by appropriate error costs or metrics. For unlabelled groups, look for compact, separated and useful clusters. Compare candidates on the same folds. Prefer a simpler model if performance is similar and explanation matters.`],
        ["Bagging, random forests and boosting", `An **ensemble** combines several models. For regression average their numbers. For classification, take the most votes or average class probabilities. A weighted average gives stronger models more say. For predictions 10 and 20 with weights 0.7 and 0.3, the result is 7 + 6 = 13. If models make identical mistakes, averaging cannot remove them.

### Bagging means bootstrap aggregating
Draw n rows **with replacement** from n training rows. With A B C D, a possible bootstrap sample is B B D A. C is out of bag for that model. Repeat independently to fit many trees. Combine predictions. Errors caused by the particular sample tend to cancel. This reduces variance for unstable learners.

**Random forest** goes further. At each split the tree considers a random subset of input features. Otherwise a very strong feature might lead every tree to split the same way. Reduced correlation makes voting more effective. Out-of-bag evaluation predicts each row using only trees whose sample omitted it.

### Boosting learns in sequence
Fit a small weak learner. Then focus the next learner on what the existing combination gets wrong. **AdaBoost** increases the relative weights of misclassified rows and combines learners by a weighted vote. **Gradient boosting** fits the next learner to a loss-reducing correction, which is the residual for squared loss. If the current prediction is 10, the correction is 4 and the learning rate is 0.25, the new prediction is 11.

| | Bagging | Boosting |
| Training | Independent, can run in parallel | Sequential corrections |
| Data | Bootstrap samples | Reweighted examples or new targets |
| Main strength | Often lowers variance | Often reduces bias |
| Risks | Extra memory, correlated models | Noise, too many rounds |

> Bagging asks for independent attempts. Boosting lets the next learner study the mistakes.`],
        ["Bayesian inference and networks", `In Module 3, evidence changed the probability of a class. The same rule can update belief in an entire model or parameter. **Prior** expresses belief before seeing data, **likelihood** scores how well a candidate explains the data, **posterior** is updated belief.

= Posterior is proportional to likelihood × prior
**Maximum likelihood (ML or MLE)** picks the parameter value that makes the observations most likely. **Maximum a posteriori (MAP)** picks the highest posterior value, incorporating the prior. For two models with equal priors and likelihoods 0.8 and 0.2, posterior weights are 0.8 and 0.2. Bayesian model averaging keeps both predictions and weights them by those probabilities. If they predict 10 and 20, the combined prediction is 12.

A **Bayesian network** represents probabilistic dependencies by a directed graph without cycles. Each node is a variable and stores probabilities given its parents. For rain → wet road → delay, knowing the road condition screens off the extra information about rain for delay under this model.
= P(rain, wet, delay) = P(rain) × P(wet given rain) × P(delay given wet)
If these terms are 0.3, 0.8 and 0.5, the probability of all three events is 0.12. A network can infer likely causes from observed effects. An arrow by itself does not establish causation.`],
        ["Mixture models and EM", `Imagine the canteen records purchase amounts but loses the tag telling whether an order was for one person or a group. One bell-shaped curve around ₹50 and another around ₹200 could explain two peaks. A **mixture model** treats each observation as coming from one hidden source called a component.

\`\`\`
choose a component by its weight
         ↙                 ↘
  individual (70%)      group (30%)
    draw amount         draw amount
         ↘                 ↙
         observed amount
\`\`\`

A **Gaussian mixture model (GMM)** gives each component a mean and variance, or a covariance matrix for multiple features. Mixture weights sum to 1. The total density is the sum of each component density multiplied by its weight. The model is generative because it can simulate new observations.

**Expectation–Maximisation (EM)** alternates two questions. If we knew the curves, how much would each explain each bill? If we knew those shares, where should the curves move?

1. Initialise component weights, means and spreads.
2. **E-step.** For each bill compute weight × density for each curve. Divide each result by their sum to get responsibilities. Scores 0.12 and 0.03 give shares 0.8 and 0.2.
3. **M-step.** Refit each component using the shares as weights. Its new weight is its average responsibility. Its mean is the weighted average of the observations. Its variance is the weighted average squared distance from that new mean.
4. Repeat until likelihood improvement is tiny. Exact EM does not decrease the observed likelihood, but different starting values may lead to different local solutions.

For bills 40 and 100 with component A shares 0.8 and 0.2, its new mean is (0.8 × 40 + 0.2 × 100)/(0.8 + 0.2) = 52. Its new weight is (0.8 + 0.2)/2 = 0.5. K-means assigns a whole point to one centre. EM for GMM allows partial responsibility.

A **parametric** model like a fixed-component GMM or fixed-input linear regression has a fixed number of parameters as the number of examples increases. A **non-parametric** method like KNN can grow with the sample. It may still have settings to tune.`]
      ],
      recap: ["A repeatable wrong shape suggests bias. Unstable predictions suggest variance.", "Bagging resamples rows. A forest adds random feature subsets per split.", "Boosting corrects previous errors in sequence.", "E estimates shares. M moves parameters. Repeat.", "Likelihood times prior gives an unnormalised posterior."],
      quiz: [
        ["Why bootstrap with replacement?", "To create varied samples of the original size with repetitions and omissions."],
        ["How does a random forest differ from ordinary tree bagging?", "It also restricts features considered randomly at each split."],
        ["Must every base learner be tuned for an ensemble to improve?", "No. Diversity and useful predictions matter. Validate the combined model."],
        ["What distinguishes MAP and MLE?", "MAP includes the prior. MLE maximises likelihood alone."],
        ["Two weighted component scores are 0.06 and 0.04. What are their responsibilities?", "Divide by 0.10 to get 60% and 40%."],
        ["Which method changes the training emphasis after mistakes?", "Boosting. AdaBoost increases the relative weight of mistakes."]
      ],
      exam: [
        [15,"How does bagging improve an unstable decision tree? Include bootstrapping, bias and variance, random forests and boosting.",`### Why aggregate?
A deep tree can fit its training data closely but change greatly when a few rows change. This sensitivity is high variance. Bias is a systematic gap between the average prediction and truth. Bagging aims mainly to reduce variance.

### Algorithm
1. From n training rows draw n rows with replacement. One sample from A B C D might be A A B D, another C D D A.
2. Train a separate tree for each of many samples. Splits may change because different records are repeated or absent.
3. For a new case obtain one prediction per tree. Average numbers for regression or use the majority class. Votes yes, no, yes give yes.
4. For an out-of-bag estimate, predict a training case using only trees that omitted it.

### Why it works
Averaging partly independent errors smooths fluctuations. For B independent predictors of equal variance v, the mean has variance v/B. Real trees are correlated, so the gain is usually smaller. A random forest further reduces correlation by considering a random subset of features at each split.

Two benefits are more stable predictions and parallel training. Costs include memory and weaker interpretability than one tree. A shared systematic bias may remain.

### Contrast with boosting
Boosting trains learners in sequence, making each address earlier errors. AdaBoost increases the weight of misclassified cases. Gradient boosting adds corrections based on the loss. Boosting can reduce bias but needs careful learning-rate and round selection, especially with noisy labels.`,"2024–25 Q9 and 2025–26 Q11 both devoted 15 marks to ensembles. Forests also appeared in 2025–26 Q3."],
        [15,"Describe a generative mixture with a diagram, explain EM and compare parametric and non-parametric models.",`### Generative process
A mixture represents a population containing several unobserved groups. In a Gaussian mixture each component has a mean and covariance. Component weights are nonnegative and sum to one.
\`\`\`
weights → hidden group z → observed bill x
             ↑                    ↑
         choose group       use its Gaussian
\`\`\`
Choose z from the weights, then draw x from the corresponding distribution. For two components, p(x) = π₁p₁(x) + π₂p₂(x), where π represents a group weight. One curve may describe individual purchases and another group purchases.

### Estimate unknown parameters
Start with initial weights and curves. During the E-step assign a soft membership to each observation. Multiply each component density by its weight and normalise across groups. Scores 0.09 and 0.01 give memberships 0.9 and 0.1.

In the M-step update the weight to the average membership and the mean to the membership-weighted average. Recompute covariance from weighted deviations. Repeat until likelihood stabilises. Soft assignment handles overlapping populations, although poor initialisation can lead to an inferior solution.

### Model types
A fixed-component Gaussian mixture is parametric. More observations improve its parameter estimates without increasing the parameter count. Linear regression with fixed features behaves similarly. KNN is non-parametric because it retains examples and its effective complexity can grow with data. This can capture irregular shapes at higher prediction and memory cost.`,"2025–26 Q9, connected to the syllabus EM algorithm."],
        [5,"A tree scores 99% in training and 70% in validation. How would you select a replacement?",`The gap suggests overfitting. Check for a change in the data distribution or poor splitting. Hold the test set aside. Compare shallower trees, larger minimum leaf sizes and bagged trees by cross-validation on the development data. With five folds, train on four, validate on the fifth and rotate five times. Compare average performance and variation using the same folds and an appropriate metric.

Prefer a stable model with good validation performance. Refit on the full development set and assess once on the test set. Cross-validation reveals the problem and guides settings. Simplification or averaging changes the fit.`,"2023–24 Q2/Q11 and 2025–26 Q6."],
        [5,"Explain the structure and use of a Bayesian network with a small example.",`A Bayesian network represents variables as nodes of a directed acyclic graph. Each variable has a distribution conditional on its parents. Root nodes have prior distributions. Multiply these local probabilities to obtain the joint probability.

For rain → wet road → delay, let P(rain) = 0.4, P(wet given rain) = 0.9 and P(delay given wet) = 0.5. The joint probability of these three events is 0.4 × 0.9 × 0.5 = 0.18. The graph assumes that once road wetness is known, rain supplies no further information about delay. Observed evidence can update estimates for hidden variables.`,"2025–26 Q5."]
      ]
    },
    {
      title: "Hidden Markov models",
      why: "You see umbrellas at the door but cannot see the weather. Can yesterday’s clue help decode today’s?",
      lessons: [
        ["What is hidden?", `A **sequence** has meaningful order. In a time series, sales observations arrive over time and may show a trend, weekly patterns and unpredictable noise. Yesterday's sales and last week's sales can help predict tomorrow. Use chronological validation so future values stay out of training.

A **Markov chain** models a state changing over time. In a first-order chain the next state depends only on the current one once it is known. In a **Hidden Markov Model (HMM)** the state itself is hidden. We observe a clue emitted by it.

\`\`\`
hidden       weather 1 → weather 2 → weather 3
                 ↓           ↓           ↓
observed      umbrella    no umbrella  umbrella
\`\`\`

An HMM needs possible states and observations plus three probability tables.
- **Initial probabilities π** give the chance of starting in each state.
- **Transition matrix A** gives P(next state given current state).
- **Emission matrix B** gives P(observation given current state). In the basic model this observation depends only on its state.

A path score multiplies the initial probability, the first emission and then each transition and next emission. The path score is a joint probability of that path and the observations.`],
        ["One table for forward and Viterbi", `Take two states, rainy R and sunny S, equally likely at the start. Stay in the same weather with probability 0.75 or switch with 0.25. Umbrella probability is 0.8 in rain and 0.2 in sun. We see an umbrella on day 1 and none on day 2.

Day 1 scores are 0.5 × 0.8 = 0.4 for rain and 0.5 × 0.2 = 0.1 for sun. On day 2 multiply by the transition and then by the chance of **no** umbrella.

| Path | Product | Score |
| R → R | 0.4 × 0.75 × 0.2 | 0.060 |
| R → S | 0.4 × 0.25 × 0.8 | 0.080 |
| S → R | 0.1 × 0.25 × 0.2 | 0.005 |
| S → S | 0.1 × 0.75 × 0.8 | 0.060 |

**Forward** asks how likely the observed sequence is over all hidden routes. Add incoming scores reaching each state. End R = 0.060 + 0.005 = 0.065, end S = 0.080 + 0.060 = 0.140. Total = 0.205.

**Viterbi** asks for the single best route. Keep only the largest incoming score at each state and record its predecessor. End R keeps 0.060 from R, end S keeps 0.080 from R. Pick the higher final score and trace back. The best route is R → S. Its joint score is 0.080. Its conditional probability given the observations is 0.080/0.205 ≈ 39%.

For longer sequences carry the running sum or best score per state, avoiding enumeration of every path. For T steps and N states, the usual dense calculation takes O(TN²) work.`],
        ["Backward, smoothing and learning", `Suppose we ask how likely rain was **on day 1 given both clues**. The forward score knows the past and present. A backward score measures the likelihood of future observations if the present state were known.

1. At the final day set each backward score to 1 since no more clues remain.
2. From rain on day 1, the chance of no umbrella on day 2 is 0.75 × 0.2 + 0.25 × 0.8 = 0.35.
3. From sun on day 1, it is 0.25 × 0.2 + 0.75 × 0.8 = 0.65.
4. Multiply forward by backward for each state. Rain gives 0.4 × 0.35 = 0.14. Sun gives 0.1 × 0.65 = 0.065.
5. Normalise. Day 1 rain probability with both clues is 0.14/(0.14 + 0.065) ≈ 68.3%.

**Forward–backward** yields a posterior distribution at each time. Independently choosing the best state at each time can differ from Viterbi's best complete path. **Baum–Welch** is EM for HMMs. Use forward–backward to estimate expected state and transition counts, then normalise counts to update start, transition and emission probabilities.`],
        ["Classification, tagging and CRFs", `**Sequence classification** gives one label to a whole sequence. For speech, train one HMM per spoken digit. Given new audio features, use the forward likelihood under each HMM, multiply by that digit's prior and choose the largest.

**Sequence labelling** gives one label per position. In part-of-speech (POS) tagging, words are visible and tags like noun and verb are hidden. In “book a seat”, book is a verb. In “read a book”, it is a noun. Tag transitions and word emissions help Viterbi find a coherent tag sequence.

A **conditional random field (CRF)** directly models P(tags given words). A linear-chain CRF scores word features and adjacent tag combinations over a whole sequence. It converts scores to probabilities by normalising across possible tag sequences. It can use overlapping cues such as previous words, capital letters and suffixes without modelling how words are generated. An HMM instead models the joint probability of words and tags through transitions and emissions.`]
      ],
      recap: ["π starts, A moves, B emits.", "Sum for likelihood. Max and backtrack for the path.", "Forward × backward, then normalise for one state.", "One label per sequence is classification. POS assigns one per word."],
      quiz: [
        ["What does the Markov assumption say?", "Given the current state, older states add no further information about the next state in a first-order model."],
        ["Which algorithm returns the highest-scoring full state sequence?", "Viterbi."],
        ["Why initialise the last backward score to 1?", "The empty future requires no more events. Multiplying by 1 preserves the path score."],
        ["Which method estimates HMM parameters from unlabelled observations?", "Baum–Welch, an instance of EM."],
        ["What is hidden in a POS tagging HMM?", "The grammatical tags. The words are observed."]
      ],
      exam: [
        [15,"Explain HMM structure, forward–backward and Viterbi using part-of-speech tagging.",`### Model
An HMM describes a sequence of hidden states producing visible observations. In POS tagging the states are tags and the observations are words. Initial probabilities π specify the first tag. A contains tag-to-tag transition probabilities. B contains the probability of a word given a tag. Each tag depends on the previous one and each word depends on its current tag.

\`\`\`
  verb → determiner → noun
    ↓         ↓         ↓
  book        a        seat
\`\`\`

### Forward–backward
Initialise a forward score for each tag as its initial probability times its emission for the first word. For each later tag, sum the previous scores multiplied by transitions into the tag and multiply by the current emission. Sum the final scores to find the likelihood of the sentence.

Start backward scores at one at the last position. Move left, summing transition × next emission × next backward score over possible next states. At a position, multiply each forward and backward score and normalise across tags. This gives the probability of each tag using the full sentence.

### Viterbi
Use the same initialisation but keep the maximum incoming contribution and a pointer to its predecessor. Starting from the largest final score, trace pointers back to find the best complete tag sequence. If two incoming contributions are 0.08 and 0.06 after emission, forward keeps 0.14 while Viterbi keeps 0.08 and its pointer. This explains how the same word can receive different tags in different contexts.`,"Module 5 synthesis. The three reviewed papers give limited direct evidence for this topic."],
        [5,"Compare an HMM and a linear-chain CRF for word tagging.",`An HMM is generative. It models a joint probability for words and tags using a starting distribution, tag transitions and word emissions. Each word depends only on its tag under the basic assumptions.

A CRF is discriminative. It conditions on the whole observed sentence and scores candidate tag sequences from features and neighbouring tag pairs. Its probabilities are normalised across tag sequences. It can use overlapping cues such as a capital letter, the previous word and a suffix. Both can use dynamic programming to decode a best tag sequence.`,"Direct comparison based on Module 5."]
      ]
    },
    {
      title: "Association rules",
      why: "People who buy bread often buy milk. Is milk genuinely more popular with them, or does everyone buy it?",
      lessons: [
        ["Support, confidence and lift", `A transaction is a set of distinct items bought together. A **frequent itemset** appears in at least a chosen minimum number or proportion of transactions. An **association rule** X → Y suggests that baskets with X often contain Y as well. X and Y are disjoint. The arrow expresses a condition, without proving cause or time order.

Use B for bread, M for milk and E for eggs. Our five baskets are BM, BME, BE, BM and E.

| Count | B | M | E | BM | BE | ME | BME |
| Baskets | 4 | 3 | 3 | 3 | 2 | 1 | 1 |

### Bread → milk
1. **Support** asks how common the pair is among all baskets. Count both / total = 3/5 = 60%.
2. **Confidence** asks what fraction of bread baskets also have milk. Count both / count bread = 3/4 = 75%.
3. **Lift** compares confidence to the usual milk rate. Confidence / support of milk = 0.75/0.60 = 1.25.

The milk rate in bread baskets is 25% higher relative to baseline. Lift above 1 indicates positive association, 1 indicates independence in these frequencies and below 1 indicates negative association. Reverse the rule and confidence becomes 3/3 = 100%. Support and lift stay the same.

> High confidence alone can mislead. If 90% of all baskets have milk but only 80% of bread baskets do, lift is below one.`],
        ["Apriori by hand", `An itemset can appear only in baskets containing all of its subsets. If milk and eggs appear together once, adding bread cannot create a second occurrence. This is the **Apriori property**. Every subset of a frequent itemset is frequent.

Use minimum support 40% of 5 = 2 baskets and minimum confidence 70%.
1. Count individual items. B4, M3, E3 all survive. These form the frequent list L1.
2. Join them to form candidate pairs C2. Count BM3, BE2 and ME1. Keep BM and BE as L2.
3. Joining BM and BE suggests BME. Prune it before counting because ME failed. Stop when there are no remaining candidates.
4. Generate rules from retained sets. B → M gives 75% and M → B gives 100%. Both pass. B → E gives 2/4 = 50% and E → B gives 2/3 ≈ 66.7%. Both fail confidence despite adequate support.

For a larger frequent set ABC consider all nonempty proper left sides, including AB → C and A → BC. The support threshold controls itemsets. The confidence threshold filters rules afterward.`],
        ["FP-growth and scaling up", `**Frequent Pattern Growth** avoids listing every candidate set. It compresses common basket beginnings into a frequent-pattern tree.

1. Scan once for frequent items. Drop rare ones and sort frequent items by descending count. Break ties consistently, here B, M, E.
2. Scan again. Insert each sorted basket as a path, incrementing counts for shared prefixes. Link nodes for the same item in a header table.
3. Starting with a low-frequency item, collect all paths leading to it with their counts. These paths form its **conditional pattern base**.
4. Remove infrequent prefixes, build the conditional tree and mine it recursively, appending the suffix item to discovered patterns.

\`\`\`
root
 ├─ B (4)
 │   ├─ M (3)
 │   │   └─ E (1)
 │   └─ E (1)
 └─ E (1)
\`\`\`

For E, the prefixes are BM once, B once and an empty path once. B appears twice in those prefixes while M appears once. At minimum count 2 only B qualifies, which gives BE with support count 2. For M the prefix B appears three times, giving BM.

**Scale matters.** Apriori is easy to trace but may need a database scan per itemset size and many candidates. FP-growth usually needs two scans of the original data and shares prefixes, though trees may be large if baskets share little. Parallel mining can assign suffix groups to workers. A vertical alternative stores transaction ID sets per item and counts pairs by intersecting their ID sets. Very low support may produce huge numbers of patterns even with efficient algorithms.`]
      ],
      recap: ["Support divides by all baskets. Confidence divides by the left side. Lift divides confidence by the right side's base rate.", "An infrequent subset rules out every superset.", "Apriori joins and prunes. FP-growth shares prefixes and mines by suffix."],
      quiz: [
        ["20 of 50 baskets have A, 10 have B and 8 have both. Compute A → B.", "Support = 8/50 = 16%. Confidence = 8/20 = 40%. Lift = 0.4/0.2 = 2."],
        ["Which measure changes if the rule reverses?", "Confidence may change. Pair support and lift remain the same."],
        ["AC is infrequent. Should ABC be counted?", "No. Every ABC occurrence would also be an AC occurrence."],
        ["What does an FP-tree node count?", "The number of transactions sharing that prefix through the node."],
        ["If minimum support is 35% of 10 baskets, what is the minimum count?", "4. A count of 3 gives only 30%."]
      ],
      exam: [
        [15,"Mine the baskets AB, ABC, AC, AB, C with Apriori at 40% support and 70% confidence. Compare with FP-growth.",`### Frequent sets
Minimum count is 0.40 × 5 = 2. Singletons A4, B3, C3 all survive. Join them and count AB3, AC2, BC1. Keep AB and AC. Although joining them suggests ABC, its subset BC is infrequent. Because a superset can occur no more often than a subset, prune ABC.

### Rules
| Rule | Support | Confidence | Decision |
| A → B | 3/5 | 3/4 = 75% | Pass |
| B → A | 3/5 | 3/3 = 100% | Pass |
| A → C | 2/5 | 2/4 = 50% | Fail |
| C → A | 2/5 | 2/3 ≈ 66.7% | Fail |

Lift for A → B is 0.75/(3/5) = 1.25, showing a positive association without establishing cause.

### FP-growth
Order frequent items A, B, C and insert the sorted baskets into a prefix tree. The root has A4 and C1. A4 has B3 and C1. B3 has C1. The prefixes before C contain A twice and B once. Only A reaches the threshold, yielding AC. The prefixes before B give AB with count 3.

Apriori explicitly generates candidates and can require repeated scans. FP-growth compresses common prefixes and recursively mines conditional trees. This can help dense datasets, although the tree and result set can still be large.`,"Module 6 practice. The syllabus explicitly names both algorithms."],
        [5,"Explain why confidence can hide a weak rule, using a calculation.",`If 100 baskets include 90 with tea, 20 with biscuits and 16 with both, the support of biscuits → tea is 16/100 = 16%. Confidence is 16/20 = 80%. This seems high until we see that 90% of all baskets contain tea.

Lift = 0.80/0.90 ≈ 0.89. Buying biscuits is associated with a lower than average tea rate in this sample. Confidence measures the conditional proportion. Lift compares that proportion with the background popularity of the consequent.`,"Module 6 fundamentals."]
      ]
    },
    {
      title: "Clustering",
      why: "The canteen has no customer labels. Can spending patterns reveal groups worth serving differently?",
      lessons: [
        ["K-means by hand", `**Clustering** looks for groups in unlabelled data. A useful clustering keeps similar points together and different groups apart under a meaningful measure. Decide which features matter and scale them appropriately. A good method should handle the dataset's size, shape, noise and reporting needs.

**K-means** represents each cluster by its mean or centroid. It aims to minimise within-cluster sum of squared distances (WCSS). Imagine moving k collection counters so that the walk to the nearest one is short, with long walks penalised extra.

### Two clusters for 1, 2, 4, 9, 10
Start with centres 1 and 4.

| Round | First group | Second group | New centres |
| 1 | 1, 2 | 4, 9, 10 | 1.5 and 23/3 ≈ 7.67 |
| 2 | 1, 2, 4 | 9, 10 | 7/3 ≈ 2.33 and 9.5 |
| 3 | 1, 2, 4 | 9, 10 | Unchanged, stop |

Why did 4 move? After round 1 it is 2.5 from 1.5 but about 3.67 from 7.67. Always assign all points using the current centres before updating the means. In two dimensions average x and y separately.

Each assignment and update cannot increase WCSS, but a poor initial choice can give a poor local solution. Try several starts or k-means++ seeding, which favours points far from existing centres. If a group empties, reinitialise its centre, for example at a poorly represented point.

**Choosing k.** Plot WCSS against k and look for an elbow where improvement slows. A silhouette score compares cohesion and separation. For an example with average own-cluster distance a and nearest other cluster's average distance b, its silhouette is (b − a)/max(a,b). With a = 2, b = 5 it is 0.6. A value near 1 is good, near 0 suggests overlap and negative suggests a possible misassignment.

> KNN needs known labels for a classification vote. K-means discovers groups. The k counts neighbours in one and centres in the other.`],
        ["Hierarchical clustering and Ward’s method", `**Agglomerative** clustering starts with one group per point. Merge the closest pair, update intergroup distances and repeat until one group remains or a stopping rule is met. **Divisive** clustering begins with all points together and splits. Draw the nesting as a **dendrogram**. Cutting the tree at a chosen height gives a partition.

How far apart are A = {1, 3} and B = {7, 9}? The cross-group distances are 6, 8, 4 and 6.

| Linkage | What to use | Value | Tendency |
| Single | Smallest cross-distance | 4 | Follows chains, even noisy bridges |
| Complete | Largest cross-distance | 8 | Compact groups, sensitive to extremes |
| Average | Mean of all cross-distances | 24/4 = 6 | Compromise |

**Ward's algorithm** merges the pair that increases within-cluster squared error the least. It considers group sizes as well as centre separation. For Euclidean data, this increase is
= Δ = [size A × size B / (size A + size B)] × squared distance between means
Here the means are 2 and 8. The increase is (2 × 2 / 4) × 6² = 36. Compare this value for candidate pairs and merge the smallest. It favours compact groups. Ordinary agglomerative merges are irreversible and a full distance table can be expensive.`],
        ["Minimum spanning tree clustering", `Make each point a vertex and use distances as edge weights. A **minimum spanning tree (MST)** connects all n vertices with n − 1 edges, no cycles and the smallest possible total weight.

With Kruskal's algorithm, sort edges from lightest to heaviest. Add an edge only if its endpoints are still in different connected components. Stop when connected. Then cut the k − 1 heaviest tree edges to obtain k groups.

\`\`\`
1 ──1── 2 ──6── 8 ──1── 9
\`\`\`
For two groups remove the edge of weight 6, leaving {1, 2} and {8, 9}. Edge labels are distances. This matches the single-linkage view at the corresponding cut, subject to ties. It can follow irregular shapes but a chain of noise points can connect otherwise separate groups.`],
        ["BIRCH for data that keeps arriving", `**Balanced Iterative Reducing and Clustering using Hierarchies (BIRCH)** stores compact summaries of small nearby groups. A clustering feature (CF) records count N, linear sum LS and squared sum SS. For multidimensional data LS is a vector and SS can store the sum of squared lengths.

= CF for {2, 4, 6} = (3, 12, 56)
The centre is LS/N = 4. The squared radius, meaning average squared distance to the centre, is SS/N − (LS/N)² = 56/3 − 16 = 8/3. For vector data subtract the squared length of the mean. Summaries merge by adding their three components.

1. Descend a balanced CF tree towards the closest summary.
2. At a leaf absorb the point if the merged radius or diameter remains within the threshold. Otherwise create a new entry. Split overflowing nodes.
3. Optionally condense the tree and remove suspected noise. Cluster the leaf summaries with a global method and optionally refine against original points.

BIRCH saves memory and supports incremental updates. Results depend on input order and the threshold. Compact summaries can obscure long, curved groups.`]
      ],
      recap: ["K-means assigns to nearest centres, then moves centres to means.", "Single takes minimum, complete maximum, average mean. Ward minimises the increase in squared error.", "Cut k − 1 tree edges for k groups.", "BIRCH remembers count, sum and squared sum."],
      quiz: [
        ["With centre candidates 2 and 10, where does 7 go?", "Distances are 5 and 3, so 7 joins the group centred at 10."],
        ["Does a smaller WCSS always mean the best k?", "No. WCSS generally falls as k increases. Use the elbow, silhouette and practical usefulness."],
        ["Which linkage is especially prone to chaining?", "Single linkage, because one close pair can connect two groups."],
        ["How many MST edges must be removed for four groups?", "Three."],
        ["What does the BIRCH summary (4, 32, 280) tell you about the centre?", "The centre is LS/N = 32/4 = 8."],
        ["What is the main difference between K-means and classification?", "K-means discovers groups in unlabelled cases. Classification learns known classes from labelled cases."]
      ],
      exam: [
        [15,"Distinguish classification from clustering. Explain the requirements of clustering and demonstrate K-means with its strengths and limits.",`### Tasks
Classification uses labelled examples to predict an existing category, such as a customer likely to renew. Clustering groups unlabelled examples, such as buyers with similar spending patterns. Cluster numbers have no built-in business meaning. Interpret groups by examining their features.

### Requirements
Choose a useful similarity measure and make scales comparable. Aim for small within-group distances and separation between groups. Check scalability, robustness to noise, appropriate shapes, sensitivity to starting conditions and interpretability. Use a silhouette score or stability checks alongside domain knowledge.

### K-means
Fix k and initialise k centres. Assign each example to its nearest centre using Euclidean distance and recompute the mean of each group. Repeat until assignments stabilise or changes fall below a tolerance. The objective is to minimise the sum of squared distances from examples to their own centres.

For 1, 3, 8, 10 with k = 2 and starting centres 1 and 8, assignments are {1, 3} and {8, 10}. Means become 2 and 9. Assignments remain unchanged on the next pass. WCSS = 1 + 1 + 1 + 1 = 4.

The algorithm is simple, fast and easy to interpret for compact numeric groups. It needs k, is sensitive to outliers and initialisation and can split curved or unequal-density clusters poorly. Repeat initialisations and examine the elbow before choosing k.`,"2024–25 Q8 and 2025–26 Q2."],
        [5,"Compare four agglomerative merge criteria using groups {1, 2} and {5, 6}.",`The four pairwise distances are 4, 5, 3 and 4. Single linkage uses the minimum 3 and can chain through isolated close points. Complete linkage uses the maximum 5, favouring compact groups. Average linkage uses (4 + 5 + 3 + 4)/4 = 4.

Ward uses the increase in within-group squared error. Group means are 1.5 and 5.5. The increase is (2 × 2 / 4) × (5.5 − 1.5)² = 16. At each step merge the pair with the smallest value under the chosen criterion and update the distances.`,"Module 7 lists all four criteria."],
        [5,"How can BIRCH cluster a large stream while retaining limited information?",`BIRCH represents a small cluster by the count, linear sum and squared sum of its observations. These statistics can be added when merging groups, so the centroid and radius can be recomputed without rereading all records.

For each new point follow nearby entries down the CF tree. Absorb it if the threshold permits, otherwise add an entry. Split nodes if they overflow. Cluster the resulting leaf summaries and optionally refine the assignments. This limits memory use, though early insertions and the threshold may affect the result.`,"Module 7 scalable clustering."]
      ]
    },
    {
      title: "Recent trends and recommenders",
      why: "How can a film service recommend a movie that you have never rated?",
      lessons: [
        ["A case study worth preparing", `The two latest papers put recommendation systems in Q10. Use this as your case study. A service wants to show five films a viewer is likely to enjoy. Ratings are explicit feedback. Clicks and viewing time are implicit clues. A missing rating might simply mean the viewer has never seen the film.

**Content-based filtering** uses what is in each film. Encode features such as comedy, mystery and action. Average the vectors of films a viewer likes, possibly giving higher ratings more weight. Score candidate films by similarity to that profile.

**Collaborative filtering** learns from interactions across users. User-based filtering finds viewers with similar ratings and proposes films they liked. Item-based filtering finds films liked by similar groups of viewers. Matrix factorization learns hidden preferences directly from the rating table.

| Question | Content-based | Collaborative |
| Evidence | Film descriptions and viewer history | Patterns of user–item interactions |
| New film with rich tags | Can score immediately for known viewers | Hard without interactions |
| Common weakness | Suggests too many similar films | Sparse ratings and new users or films |
| Example | You liked mystery, here is a mystery | Viewers with your tastes liked this documentary |

A **hybrid** combines both, adding exploration for variety. A new user can select a few genres or see popular items until enough history is available.`],
        ["Cosine similarity made small", `A vector is a list of numbers. A **dot product** multiplies matching entries and adds. A vector's length is the square root of the sum of its squared entries. Cosine similarity divides the dot product by both lengths so direction matters more than size.

Let a viewer's profile across mystery and comedy be u = (3, 4). Candidate A = (0, 5) and B = (5, 0). All three lengths are 5 because √(3² + 4²) = 5 and √(0² + 5²) = 5.
= Similarity to A = (3 × 0 + 4 × 5)/(5 × 5) = 20/25 = 0.8
= Similarity to B = (3 × 5 + 4 × 0)/(5 × 5) = 15/25 = 0.6
Rank A higher. Avoid dividing by zero for a viewer with no profile. Use onboarding preferences or a fallback list.

### Judge the result
Use earlier interactions to predict later ones. Hide future ratings during training. For explicit ratings use MAE or RMSE. For a ranked list, precision@5 is the fraction of five suggestions that are relevant. Recall@5 divides the relevant hits by all relevant held-out items. Three hits out of five suggestions when six relevant items were available give 60% precision and 50% recall. Also check diversity and whether less popular films ever get exposure.`],
        ["Matrix factorization and completion", `Suppose there are m users and n films. A rating matrix R has a row per user and a column per film. Empty cells are unknown. Rather than estimate each independently, assume a small number d of hidden preferences explain much of the pattern.

= R ≈ U × Vᵀ
U has m rows of user preferences, V has n rows of film features. Each row contains d learned numbers called **latent factors**. The superscript T turns rows into columns so matching numbers meet. Each estimated rating is a dot product. These factors can be useful even when we have no simple name for each.

If user (1, 2) meets film (2, 1), the predicted rating is 1 × 2 + 2 × 1 = 4. Another film (1, 1) scores 3. Prefer the first if both are unseen.

### How the factors are learned
Start with small values. On known ratings, compare actual ratings with dot products. Minimise the sum of squared errors plus a penalty on large factor values. In **alternating least squares (ALS)**, hold film factors still while fitting user vectors, then hold users still while fitting film vectors. Repeat until error stabilises. Another method, stochastic gradient descent, updates the relevant vectors after seeing a rating.

**Matrix completion** estimates missing cells. Very few known values admit many competing completions. Popular films receive more exposure, so observed entries are biased. Regularisation helps overfitting. Side information helps cold starts. With explicit ratings, treating every blank as a zero would confuse unseen with disliked. Use appropriate confidence weights for implicit feedback.`],
        ["Other learning trends in plain language", `| Approach | Main idea | Example and challenge |
| Online learning | Update in small steps as data arrives | Adapt recommendations after each interaction. Updates may chase noise. |
| Distributed learning | Split data or model computations across workers and combine updates | Train on millions of ratings. Synchronisation and communication cost time. |
| Continual learning | Learn changing tasks over time while retaining earlier skills | Add a new film genre. Revisit older samples to reduce catastrophic forgetting. |
| Transfer learning | Reuse a model learned on another task | Adapt a language model to review sentiment with few labels. Unrelated tasks can hurt. |
| Self-supervised learning | Create training targets from the data itself | Hide a word and predict it from context to learn representations. |
| Federated learning | Devices train locally and send updates for aggregation | Learn user patterns without centralising raw histories. Updates can still reveal information. |

**Generative AI** learns a distribution over data and can produce new examples such as a summary of reviews. A transformer uses attention to weight relationships between tokens in context. For recommendations it could represent a sequence of watched films to predict a likely next film. Validate outputs because a plausible answer can be incorrect.

To present a case study, connect **goal → data → method → evaluation → limits**. For the film case include consent for history collection, minimal data retention, ranking quality and a way for users to correct poor recommendations.`]
      ],
      recap: ["Content uses attributes. Collaborative filtering uses interaction patterns.", "Cosine divides a dot product by both lengths. Factorization predicts ratings with learned dot products.", "Blank ratings are unknown. Cold start means little history.", "Online updates as data arrives. Distributed shares work. Continual tries to retain older skills."],
      quiz: [
        ["What is a latent factor?", "A learned hidden dimension of a user or item representation inferred from interaction patterns."],
        ["Compute the predicted rating for user (2, 1) and item (1, 2).", "2 × 1 + 1 × 2 = 4."],
        ["What does ALS alternate?", "Fit user vectors with item vectors fixed, then item vectors with user vectors fixed."],
        ["What is catastrophic forgetting?", "When training on new tasks significantly damages performance on earlier tasks."],
        ["How can distributed training scale?", "Multiple workers process different data batches or model parts concurrently and combine their results."],
        ["How would you recommend a film with tags but no views?", "Use its tags to score it against existing viewer profiles with content-based filtering."]
      ],
      exam: [
        [15,"Explain collaborative filtering by matrix factorization, including a worked prediction, sparse data and one training method.",`### Representation and prediction
Collaborative filtering uses interaction patterns shared by many users. In an m × n rating matrix R, users occupy rows and films occupy columns. Most users have rated few films. To share information, learn d latent factors per user and film, with d much smaller than m and n.

Approximate R by U × Vᵀ, with U of size m × d and V of size n × d. The dot product of a user vector and film vector estimates the corresponding rating. For user (1, 2) and film (2, 1), the score is 4. A film with vector (1, 1) scores 3. Rank unseen films by their estimated scores and show a short list.

### Sparse matrix completion
Unknown ratings may represent unseen films. Many completions can agree with the small set of observations. New users and items have little evidence, popular items dominate and an overly flexible model can memorise observed scores. Choose a small latent dimension, penalise large factors and add side features or onboarding preferences. Evaluate future recommendations using held-out later interactions.

### Alternating least squares
Start with initial factors. With item factors fixed, minimise regularised squared error on known ratings for each user vector. Then fix these user vectors and update the item vectors. Repeat until the loss stabilises or validation performance stops improving. Measure RMSE for ratings or precision at k for a ranked list. This process exploits shared preferences while storing fewer numbers than a full dense prediction table.`,"2025–26 Q10 covered matrix factorization, sparse completion and an estimation method."],
        [15,"Contrast content-based and collaborative recommendations. Explain a complete recommendation pipeline and show cosine scoring.",`### Two approaches
Content-based filtering uses item properties such as genre and language. Build a viewer profile from attributes of liked films. This supports new tagged films but may lead to repetitive choices. Collaborative methods examine the behaviour of similar viewers or co-rated films. They can discover unexpected matches even without detailed item descriptions. Sparse interactions and cold starts cause difficulty.

### Pipeline
Collect consented ratings and interaction history, clean duplicates and split earlier from later interactions. Generate candidates from attributes or similar users. Remove already watched and unavailable films. Score, rank and diversify the best candidates. Display the top k, gather feedback and compare future precision at k with a popularity baseline. A hybrid can offer popular films for new viewers and personalise as history grows.

### Numerical illustration
For a profile (3, 4), candidate A(0, 5) and candidate B(5, 0), each vector has length 5. Cosine similarity is the dot product divided by the product of the two lengths.
= A scores (3 × 0 + 4 × 5)/25 = 0.8
= B scores (3 × 5 + 4 × 0)/25 = 0.6
Prefer A because its direction is closer to the viewer profile. This is a similarity score, so it need not equal the probability the viewer will like the film.`,"2024–25 Q10. Recommendation systems returned in 2025–26 Q10."],
        [5,"Distinguish online, distributed and continual learning with examples.",`Online learning updates a model as new examples arrive. A recommender could adjust after each film rating. Distributed learning spreads training across machines, for instance by computing gradient updates on different batches and combining them. It improves capacity and throughput when communication overhead is controlled.

Continual learning seeks to acquire new skills over time while preserving old ones. A system adding a new language may forget how to classify earlier ones. Replaying a small collection of older examples can reduce forgetting. These approaches can be combined because they address different problems.`,"Distributed and continual learning appeared in 2025–26 Group A."]
      ]
    }
  ]
};
