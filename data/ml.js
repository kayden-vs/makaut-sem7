window.guide.ml = {
  evidence: `**Study explanations first.** Three archived MAKAUT papers list PECICB702A, Machine Learning, UPID 007554 alongside CS and IT codes. Each allowed three hours for 70 marks. Pick 10 of 12 one-mark questions, 3 of 5 five-mark questions and 3 of 5 fifteen-mark questions. Check the instructions on your own paper.

**On revision, prioritise bagging and random forests, recommenders, KNN and Naive Bayes.** The first two families each had a long question in both 2024–25 and 2025–26. The other pair featured in both earlier papers. Next cover regression, validation, K-means and PCA. The sample is small. Keep HMM and association rules on your list even though they barely show up here.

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
      why: "At 10 am the canteen has to decide how many rolls to make. Yesterday’s sales are in a notebook. How do you turn those pages into a decision about today?",
      lessons: [
        ["From yesterday’s sales to a prediction", `Imagine the cook asks you for a number. Make too many rolls and they go to waste. Make too few and the queue is still there when the last roll goes. You could always say “make 50”. Then you notice something in last week’s notebook.

| Day | Weather at 10 | Campus event? | Rolls sold |
| Monday | Dry | Yes | 65 |
| Tuesday | Dry | No | 55 |
| Wednesday | Wet | No | 30 |
| Thursday | Wet | Yes | 40 |

Assume there was enough stock to serve everyone. On both dry days sales were higher than on either wet day. Within each pair, the event day sold ten more. If tomorrow is wet with an event, **40** seems a more defensible first guess than 50. Four days are very little evidence, though. We'll come back to that doubt.

You just did three separate things. You looked at old examples, picked a pattern and used it on a day whose sales you didn't know. Those three steps explain much of this subject.

### Who learns what?
One row is a **training example**. The clues available at prediction time, like weather and event status, are **features**. We collect them under the letter **x**. The number we want to predict is the **target**, written **y**. On Thursday, x was “wet, event” and y was 40.

A **model** is the rule that converts clues into a prediction. For these four rows one possible rule is “start at 30, add 25 if dry and 10 if there’s an event”. A proposed rule is also called a **hypothesis**, often written h. Read the following as “apply the rule to the clues to get a guess”.

= ŷ = h(x)

The little hat distinguishes **ŷ**, what we guessed, from **y**, what actually happened. We can calculate ŷ at 10 am. We only find out y after lunch.

If you type the numbers 30, 25 and 10 into a program yourself, you've programmed the rule. In **machine learning**, you give a learning algorithm examples and a way to judge predictions. It chooses the numbers or the rule during **training**. Later the trained model makes predictions. That use of the rule is called **inference**.

### What would count as learning?
Suppose two cooks disagree about whose guesses are better. Give them the same new days. If one predicted 40 and the canteen sold 44, that guess was off by 4 rolls. Count the size of each miss and take the average. A smaller average means more accurate forecasts under this measure.

In an exam you can use the classic definition. A program learns from **experience E** on a **task T** if its **performance P** on that task improves with experience. Here E is the sales history, T is forecasting sales and P can be measured by the average size of the errors on new days.

**Artificial intelligence** is the broader field. A program that plans moves by searching a chessboard can use entirely hand-written rules. ML is the part where experience improves performance. In Unit 2 you'll see how a model made of several layers can even learn which patterns to look for. That approach is called **deep learning**.`],
        ["Change the question and the way you learn changes", `The manager looks at the notebook and says, “I only need to know whether to call an extra helper. One person can serve up to 50 rolls.”

Now 55 and 65 lead to exactly the same decision. Mark every day above 50 **busy**, and every other day **quiet**. The new target is a category. The correct category attached to an example is its **label**. A rule that predicts the category is a **classifier**. Here it has exactly two possible answers, so it's a **binary classifier**.

Predicting 55 rolls was **regression**. Predicting “busy” is **classification**. Both are **supervised learning** because each old example comes with an answer against which the model can check its guess. The type of feedback available determines the **learning paradigm**, or way of learning.

### What if nobody wrote the answers?
Suppose the notebook contains shopping baskets but no one has marked what kind of customer each person is. You notice some buy tea and toast while others buy a full meal. Discovering groups of similar customers is **clustering**. Discovering that people who buy tea often also buy toast is **association rule mining**. Both use **unsupervised learning**. There is no supplied correct group or rule. Units 6 and 7 return to this distinction.

Now suppose there are 1,000 comments about the food and a student has labelled only 30 as positive or negative. You can learn from those 30 and use similarities among the other 970 comments to improve the model. That's **semi-supervised learning**.

If the student has time to label ten more, which ten should you show them? In **pool-based active learning**, train on the 30, score the remaining pool, ask the student to label informative examples and train again. “Great food, terrible wait” might teach more than another “excellent”. Choosing ten nearly identical confusing comments would waste the opportunity, so look for variety too. Active learning decides **which labels to request**. Semi-supervised learning decides **how to use examples without labels**. They can work together.

### What if today's choice changes tomorrow's evidence?
The cook makes only 40 rolls and sells out. Were there 40 willing buyers or 80? The record doesn't say. The decision itself limited what we could observe.

Instead of supplying the correct order quantity each morning, we can let a learner try quantities and give it feedback on the outcome. This is **reinforcement learning**. The decision maker (**agent**) sees the situation (**state**), chooses how many to cook (**action**) and receives a score (**reward**) based on sales, waste and perhaps lost customers. The strategy for choosing actions is its **policy**.

Making the usual quantity uses what we know (**exploitation**). Occasionally trying a different quantity to learn about demand is **exploration**. We want good results over time. In chess a move might sacrifice a piece today and win the game later. That is why a learner must sometimes connect a delayed reward to an earlier action.

> When a question describes an application, first identify the feedback. An answer on each row, a pattern hidden in unlabelled rows and a reward after an action lead to different methods.`],
        ["How a machine represents a busy day", `Return to the four days when stock was sufficient. Monday and Tuesday were busy. Wednesday and Thursday were quiet. You noticed that both busy days were dry. Could a program discover the same idea?

First choose what the program is allowed to see. Represent a day as (weather, event). Allow a question mark to mean “either value”. Then (Dry, ?) says “call any dry day busy”. This is **knowledge representation**. A table stores observations, a rule describes a condition, and a graph could connect customers to the items they bought. The representation determines which relationships are easy to express.

### Learn one concept by changing the rule as little as possible
The concept we want is “busy”. Busy days are **positive examples**. Quiet days are **negative examples**. Imagine the learner starts with a rule that accepts nothing. Watch what it has to change when it sees each positive example.

| Observation | Rule after seeing it | Reason |
| Monday (Dry, Yes) is busy | (Dry, Yes) | Match this exact example |
| Tuesday (Dry, No) is busy | (Dry, ?) | Both are dry, but an event is optional |
| Wednesday and Thursday are quiet | (Dry, ?) | This procedure only updates on positive examples |

This procedure is **Find-S**. It searches for the most specific rule of this form that covers all positive examples. “Specific” means it lets through as few combinations as the rule format permits. Replacing a condition with ? makes the rule more general.

What if a dry Friday with no event turns out quiet? The learner keeps (Dry, ?) because it ignores negatives. Worse, Tuesday and Friday now have identical inputs but opposite answers. **No deterministic rule using just those two inputs can get both right.** A deterministic rule must give the same output for the same input.

Keep only rules that accept every busy example and reject every quiet one. The survivors form the **version space**. The contradiction makes that space empty for this representation. Before blaming the algorithm, check the records and ask what information is missing. Perhaps Friday was a holiday.

### Which clues can we give it?
Extracting “holiday” from the academic calendar or “weekday” from a date is **feature engineering**. Giving the model a unique date may help it recognise an old day, but recognising a date is different from recognising what makes a day busy.

A poor encoding can also invent a relationship. Coding tea, juice and water as 1, 2 and 3 makes juice look halfway between the others. A method that relies on distances would take that seriously. A separate yes/no column for each drink avoids the imaginary ordering. This is **one-hot encoding**.

There is one tempting shortcut. Add total revenue at closing time and the predictions might look fantastic. At 10 am that figure doesn't exist. This is **data leakage**. Information unavailable at decision time has slipped into training or evaluation. The next lesson shows how even perfectly legitimate-looking inputs can give a misleading result.`],
        ["Why a perfect score can be a bad sign", `Friday is a dry holiday. Only 30 rolls sell. We now have five days to learn from. For the staffing decision, “busy” still means more than 50. Two students produce very different solutions.

**Asha** proposes “busy if dry”. She gets Friday wrong. **Ravi** stores the exact dates of the two busy days and says “quiet” for every other date. He gets all five right. Which one would you trust to call the helper next week?

### First agree on what a mistake costs
Give a correct answer 0 penalty points and a wrong answer 1. That penalty on **one example** is its **loss**. This particular scoring rule is called **zero–one loss**. Here we are counting incorrect decisions. We could choose a different loss if an understaffed lunch were much worse than paying an extra helper.

| Training day | Actual | Asha’s guess | Her loss | Ravi’s guess | His loss |
| Mon, dry | Busy | Busy | 0 | Busy | 0 |
| Tue, dry | Busy | Busy | 0 | Busy | 0 |
| Wed, wet | Quiet | Quiet | 0 | Quiet | 0 |
| Thu, wet | Quiet | Quiet | 0 | Quiet | 0 |
| Fri, dry holiday | Quiet | Busy | 1 | Quiet | 0 |

= Asha’s average training loss = (0 + 0 + 0 + 0 + 1) ÷ 5 = 0.20
= Ravi’s average training loss = 0 ÷ 5 = 0

We divide by five because we want a penalty **per day**. With zero–one loss, 0.20 means 20% of the training decisions were wrong. If we were predicting roll counts, a loss could instead be the absolute size of the miss. For 40 predicted and 44 sold, that would be 4 rolls. A loss is whatever penalty we have defined for a prediction.

The technical name for the average loss on the observed training sample is **empirical risk**. “Empirical” means based on what we observed. Choosing a rule with the lowest such average is called **empirical risk minimisation**.

### Now turn the page
Next Monday is dry and 60 rolls sell. Asha calls it busy. Ravi says quiet because the exact date is new. He has stored the answers to particular examples without learning what made them busy. That's **memorisation**. A model that fits details of its training sample so closely that it performs poorly on fresh examples has **overfit**.

Did one new Monday prove Asha’s rule is better? No. She could be lucky. What we really want is each rule’s average loss across the population of days we care about, with common types of days counting more than rare ones. This long-run average is the **true risk**, also called expected loss. We usually cannot see it directly. Even a month of unseen test days gives us an **estimate**.

**Generalisation** is the ability to perform well on new examples. **Statistical learning theory** studies how much evidence a good training score gives us about performance on unseen data. Our five-day contest shows why that is a genuine problem.

### How to run a fair contest
Use one set of days to fit rules (**training**), a separate set to compare choices such as whether to include holidays (**validation**), and a final untouched set to report performance (**test**). If you keep changing your rule after every peek at the test score, those days are now helping you choose it. They can no longer give you an independent final check.

Ravi had the freedom to store an exception for every date. Asha allowed herself only weather-based rules. The set of all rules a learner may choose from is its **hypothesis space**, written H. A single rule h is one member of H. How can we measure how much freedom H gives us?`],
        ["VC dimension · how flexible is a set of rules?", `Try a smaller staffing problem. Split lunch into time slots. Mark a slot **yes** if it needs a helper, **no** otherwise. The helper can work only one continuous shift. You can choose any start and finish time.

“Work from noon to 1 pm” is **one rule**. Feed it a time. It says yes inside the shift and no outside. Two possible answers make it a **binary classifier**. All possible start and finish choices together are a **family of binary classifiers**. That's our hypothesis space H. Mathematically each shift is an **interval** on a time line.

### Keep the times fixed. Change the answers.
Pick two times, 12 and 2. Could this family fit **whatever** answers a manager writes beside them? There are two choices for each time, giving 2 × 2 = 4 patterns.

| Noon | 2 pm | One shift that fits |
| No | No | 3 to 4 pm |
| Yes | No | 11:30 am to 12:30 pm |
| No | Yes | 1:30 to 2:30 pm |
| Yes | Yes | 11:30 am to 2:30 pm |

We used a different shift for each row. That is allowed. The rule format stayed the same. Because we can produce **every** pattern on those two fixed points, we say this family **shatters** those two points.

Add a third time between them, 1 pm. Try to cover noon and 2 pm while skipping 1 pm. Any continuous shift that reaches both ends must pass through the middle. **Yes, no, yes is impossible.** This argument works for any three distinct ordered times. A larger set would contain such a triple, so it cannot be shattered either.

### Now the definition has a meaning
The **Vapnik–Chervonenkis (VC) dimension** of a binary classifier family is the largest number n of distinct points for which **some** set of n points can be shattered. It is infinite if arbitrarily large sets can be shattered. Each point has two possible labels, so shattering n points requires all **2ⁿ** patterns.

For one interval the VC dimension is **2**. We proved both halves. A pair can be shattered, and no triple can. Merely fitting one particular timetable with a hundred correct entries proves neither half.

Why measure this? A family that can fit almost any labelling of a small sample can even fit random answers. A perfect training score then tells us less about what the learner discovered. VC dimension measures that capacity. It gives no accuracy score for a particular trained model.

> If the helper can work two shifts, the missing pattern becomes possible. We changed the family of rules, even though the three times stayed exactly the same.
### Another exam example · straight lines in a plane
Put three dots at the corners of a triangle. A straight line can cut off any one corner. Choose which side means yes and you can label any one dot, or any pair, yes. A line outside the triangle handles all yes or all no.

Four dots always leave a pattern we can't make. For the corners of a quadrilateral, try marking opposite corners yes. If a dot is inside or on an edge of the triangle made by the others, you cannot isolate it from all three. If all four are on one line, even a yes–no–yes triple fails. So straight-line classifiers in the plane, free to shift and rotate, have VC dimension **3**.`],
        ["PAC learning · what can the evidence promise?", `Suppose you allow different students to learn a busy-day rule from different random sets of old days. Even with the same method, one student might receive plenty of ordinary days and another might get an unlucky sample of mostly holidays. That creates **two different ways to talk about error**.

First, imagine a student has already handed you a rule. How often will that fixed rule be wrong on fresh days? You decide that at most 10% wrong is acceptable. This tolerance is written **ε** (epsilon). It is the **approximately correct** part.

Now rewind and repeat the whole training experiment with many different samples. How often will the method hand you a rule that meets the 10% target? You want that to happen at least 95% of the time. The allowed chance of getting a worse rule is **δ** (delta), here 5%. Confidence is 1 − δ. This is the **probably** part.

= ε = 0.10 and δ = 0.05
= With probability at least 0.95 over training samples, the learned rule’s true error is at most 0.10.

That is a **Probably Approximately Correct (PAC)** guarantee. The 95% describes the reliability of the learning procedure across samples. It does not mean that every prediction is 95% likely to be right.

In the basic **realisable** setting, assume some rule in H gives the correct answers, and training examples are independently drawn from the same distribution as future examples. For example, the underlying chances of holidays and ordinary days stay the same, and one random draw doesn’t determine the next. A class is PAC learnable in this setting if, for any chosen error and failure tolerances between 0 and 1, enough examples allow a learning algorithm to give this guarantee. The five-day notebook alone proves no such guarantee. If holidays are invisible to every rule in H, even the perfect-rule assumption may fail.

More demanding accuracy or confidence generally needs more data. So does a more flexible family in standard VC-based guarantees. And if a new hostel opens next term, tomorrow’s customers may come from a different population. Even a careful experiment about the old canteen can then answer the wrong question.

The first practical move is to improve the clues we record. Should we add every field we can collect, or could that make the problem worse?`]
      ],
      recap: ["Predict a number, predict a label, discover groups, or learn actions.", "Features are inputs. Targets are desired outputs. A hypothesis maps one to the other.", "Loss is one penalty. Empirical risk averages the training penalties. True risk averages over the population.","VC counts points that can be labelled in every possible way. PAC separates error tolerance from confidence.", "Generalisation is performance on unseen examples."],
      quiz: [
        ["What is the reward signal for?", "It gives feedback on an action or transition. The agent aims to maximise expected cumulative reward."],
        ["Which learning method asks a human to label uncertain examples?", "Active learning."],
        ["Is predicting low, medium or high sales a regression task?", "It is classification with ordered labels. Predicting a number of sales is regression."],
        ["How many labellings must be possible to shatter 3 points?", "2³ = 8."],
        ["What is the PAC confidence if δ = 0.02?", "1 − 0.02 = 0.98 or 98%."],
        ["Does more representative training data usually increase overfitting?", "No. More examples generally constrain memorisation, assuming comparable data quality and model capacity."],
        ["A rule misses two of eight training days. With zero–one loss, what is its empirical risk?","Six zeros and two ones give 2 ÷ 8 = 0.25. A quarter of training decisions were wrong. We still need fresh examples to estimate future performance."],
        ["If you correctly label 20 points with one interval, have you proved its VC dimension is at least 20?","No. That demonstrates one pattern. You would have to fit every possible labelling of the same 20 points. Even a yes–no–yes triple is impossible with one interval."],
        ["Does 95% PAC confidence mean 95% prediction accuracy?","No. Confidence describes how reliably repeated training samples yield rules meeting the chosen error limit. The error limit is a separate number."]
      ],
      exam: [
        [5,"How could an agent learn chess when only the final result is rewarded?",`The agent sees a board position as its state and selects a legal move as its action. Its policy gives the choice of move for each state. In self-play, it can earn +1 for a win, 0 for a draw and −1 for a loss.

Over repeated games, it updates estimates of which moves lead to good future outcomes. This assigns credit to earlier moves even when most immediate rewards are zero. Exploring new moves avoids getting stuck with a poor strategy. Exploiting high-value moves improves play. Evaluate against a fixed opponent using win rate.`,"Reinforcement learning appeared in all three Group A sections and 2023–24 Q5."],
        [5,"How do VC dimension and PAC learning relate to generalisation?",`**Generalisation** means performing well on new examples from the same population. A model can memorise dates and get every past staffing decision right yet fail on new dates. Low training error alone gives no guarantee.

A **binary classifier** predicts one of two labels. The VC dimension of a family of such rules is the largest number of points for which some set can be given every possible pattern of labels by choosing different rules from the family. One continuous interval can cover either of two times, both or neither. Among any three times it cannot cover the ends and skip the middle. Its VC dimension is two.

In the basic realisable **PAC** setting a perfect rule exists in the family. Given enough independent examples from the same distribution, a PAC learner returns a rule whose true error is at most ε with probability at least 1 − δ over training samples. The two tolerances control error and confidence. A larger VC dimension generally requires more evidence for the same guarantee.`,"Module 1 names both concepts. Statistical learning theory appeared in 2023–24 Q11."],
        [5,"Describe pool-based active learning and distinguish it from semi-supervised learning.",`A pool contains many unlabelled cases and a small seed set has labels. Fit a model on the seed set, rank pool cases by informativeness, query a human for the most useful labels and retrain. Stop at a budget or a validation target. For example, a spam filter can ask about messages close to its decision boundary.

Semi-supervised learning uses patterns in the unlabelled examples themselves, for example by creating temporary labels for very confident predictions. Active learning decides which new labels to purchase. The methods can be combined.`,"2023–24 Q3 and a related one-mark topic in 2024–25."]
      ]
    },
    {
      title: "Data handling and neural networks",
      why: "The sales notebook now has fifty columns, from the holiday calendar to receipt numbers. We have to decide what to keep, what to fix and how the machine can learn from it.",
      lessons: [
        ["Which information is worth keeping?", `The canteen has two dry, event-free days with different outcomes. One was an ordinary Tuesday, the other a holiday. A holiday flag could explain the difference. A receipt number would also distinguish the two days. Why prefer the holiday flag?

A holiday will happen again. A particular receipt number won't. We want a clue that helps on days we haven't seen. Turning a date into a holiday flag was **feature engineering**. Choosing which available columns to keep is **feature selection**.

Imagine you have a table of 200 days. Keep the last few weeks aside for the final test. Use earlier days for fitting and a separate block of days for checking your choices. Now try three ways to select columns.

**Filter.** Before you train a model, check whether sales tend to move with each clue. For a numeric clue like attendance, **correlation** measures how closely two quantities move together along a straight-line pattern. For categories like holiday and busy, a **chi-square test** compares the counts you saw with the counts you'd expect if the two were unrelated. Filters are fast. They can miss a pair of clues that only work together.

**Wrapper.** Try fitting a model with weather alone. Add holiday status and fit again. If the average miss on your validation days drops from 9 rolls to 5, the extra clue looks useful for this model. Add another column and repeat. You are evaluating subsets by how well the model works. The price is training many models.

**Embedded selection.** Build a preference for a short list into training itself. For example, a model can multiply each clue by an adjustable number, its **weight**. If training drives a weight to zero, that clue contributes nothing. LASSO in Unit 3 does this.

Before choosing, check if you could actually collect the clue at 10 am, what it costs and whether another column already tells you the same thing. Score filters on training rows. Compare candidate subsets on validation rows. Keep the final test answers out of both steps.`],
        ["When more columns make examples look less alike", `Suppose you want to find past days like today. Divide temperature into ten ranges. If 500 days are evenly spread, roughly 50 fall in each range. Add ten ranges of attendance. Now there are 10 × 10 = 100 combinations and only five days per combination on average. Use six such clues and there are a million combinations. Most contain no examples at all.

Each clue is a **dimension**, one direction in which two examples can differ. With many dimensions and limited data, close matches can get scarce and distances can become less informative. This is one aspect of the **curse of dimensionality**. It matters for methods like KNN, which predict by looking at nearby cases.

### Put unequal measurements on comparable scales
Suppose two days differ by 100 students and 5 degrees. A distance calculation using the raw numbers could be dominated by attendance even if 100 is a small change for this campus and 5 degrees is unusual.

A **mean** is the average. The **standard deviation** describes a typical size of deviations from that mean. Calculate it by squaring the differences from the mean, averaging those squares to get the population **variance**, then taking the square root to return to the original units. To **standardise**, express each value in units of this spread.

= Standard score = (value − training mean) ÷ training standard deviation

If normal attendance averages 500 with a standard deviation of 100, a day with 600 students scores (600 − 500) ÷ 100 = 1. If temperature averages 25 with a standard deviation of 2, a day at 30 scores 2.5. Now we can see which value is more unusual. Reuse the training averages and spreads when new days arrive.

### PCA keeps a pattern that two columns share
Imagine plotting morning attendance left to right and lunchtime footfall bottom to top. We are describing past traffic here. Lunchtime footfall would leak future information into a 10 am forecast. As more people come to campus, both counts usually rise. The dots form a narrow diagonal cloud. If you had to describe each dot with one number, its position **along** that diagonal would preserve much of the difference between quiet and busy days. Its small sideways wobble would be lost.

That's the idea behind **principal component analysis (PCA)**. Selection would keep one original column. PCA does **feature extraction**, combining columns into new ones called components.

1. Move the centre of the cloud to zero by subtracting each column's mean. Standardise when the units would otherwise give a misleading advantage.
2. Calculate the **covariance matrix**, a table showing how features vary on their own and how pairs move together. The diagonal cloud comes from two features that often rise together.
3. Find its **eigenvectors** and **eigenvalues**. For PCA think of these as direction arrows paired with the amount of variance along each arrow. The arrow with the largest value runs along the length of our cloud. The next points at right angles to it.
4. Choose the highest-variance directions. **Project** each point onto them, like dropping a perpendicular onto a line and recording where it lands. Those new coordinates are the inputs to the next model.

For a new example with **three** features, if the eigenvalues are 8, 1 and 1, total variance is 10. The first direction alone retains 8/10 = 80%. Keeping two retains 9/10 = 90%. This is the fraction of **spread** retained. It says nothing by itself about classification accuracy. A tiny sideways change could be the one clue separating two classes.

Ordinary PCA uses straight directions, so it can struggle with a curved pattern. Kernel PCA uses similarities to represent nonlinear structure. Either way, fit the transformation on training data and check the result on fresh examples.`],
        ["A model gets 99% right and catches no fraud", `Cleaning the columns doesn't solve every problem. Suppose the canteen adds online payments and wants to catch fake transactions. You have 100 past payments, one fraudulent and 99 genuine. What's the easiest way to score 99%?

Just say “genuine” every time. The score looks wonderful because **accuracy** counts correct decisions out of all decisions. But the only payment you needed to catch slipped through. **Class imbalance** means one label is much less common than another. It makes some overall scores deceptive.

Ask two questions instead. “Of the frauds, how many did we catch?” is **recall**. Here it's 0 out of 1. “Of the alarms we raised, how many were correct?” is **precision**. Here we raised no alarms, so there's no fraction to compute. In Unit 3 we'll use a bigger example to calculate both, combine them in F1 and see how changing the alarm threshold changes the results.

### Give the learner a fair chance
For a larger batch with enough frauds, **stratified splitting** keeps similar class proportions in each part when random splitting is appropriate. With just one fraud you can't place examples of fraud in two different sets. You need additional evidence.

During training you can repeat rare cases (**oversampling**), use fewer common cases (**undersampling**) or give a missed fraud a larger loss. **SMOTE** (Synthetic Minority Over-sampling Technique) makes synthetic minority cases by picking points between nearby real minority examples. If the gap crosses a region of genuine payments, those invented cases may mislead. Resample only training data. An artificially balanced test would no longer represent ordinary use.

### Is an unusual value a mistake?
A ₹40 payment might be unusual at a tea counter where most purchases cost ₹10–18. An unusual observation is an **outlier**. To flag one, put amounts in order. The lower and upper quartiles, Q1 and Q3, mark roughly the 25% and 75% positions. Their difference, the interquartile range (IQR), spans the middle half.

= Q1 = 10, Q3 = 18, so IQR = 18 − 10 = 8
= Lower fence = 10 − 1.5 × 8 = −2
= Upper fence = 18 + 1.5 × 8 = 30

Forty exceeds 30. Inspect it. It might be an extra zero, a legitimate group order or exactly the fraud you hope to detect. Removing every unusual value would erase evidence. When several features matter together, an **isolation forest** repeatedly splits the data at random. Examples that are very easy to separate from all others are suspicious.

A blank amount has a different problem. First check why it is missing. Replacing a missing value with an estimate is called **imputation**. For a numeric clue, one possible replacement is the training median, the middle value after sorting. A few giant amounts move it less than they move the mean. For a category, a common choice is the most frequent training value. You can also add a flag saying the field was missing, especially if blank fields carry information.`],
        ["What does a neuron actually compute?", `A large payment alone might be a group order. Several failed attempts alone might be a network issue. Together they could justify raising an alarm. We want a model that can combine clues and learn how much each combination matters.

Start with a tiny calculation. Give one clue a number for how strongly it should count. That's its **weight**. A positive weight pushes the score up as the clue increases. A negative one pushes it down. Add a starting allowance, the **bias**, so the score can already be high or low before either clue contributes.

= z = weight₁ × input₁ + weight₂ × input₂ + bias

Suppose the first input is the number of failed attempts, 2. The second is the number of years as a customer, 3. Try weights 0.5 and −1 and bias 1. These numbers are just for tracing the calculation.

= z = 0.5 × 2 − 1 × 3 + 1 = −1

Next comes a small rule called an **activation function**. Take **ReLU** (rectified linear unit), which keeps a positive score and turns a negative one into zero. Our neuron outputs 0. With six failed attempts instead of two, its score would be 3 − 3 + 1 = 1, so it would pass 1 onwards.

### Why have several layers?
One neuron can respond to repeated failures. A second might respond strongly to very new accounts. With amount as another input, the network can also learn to respond to unusually large payments. The next layer can use both signals. The intermediate neurons form a **hidden layer** because we don't supply the correct answer for each of them. We supply the final fraud label.

\`\`\`
inputs        hidden layer     output
attempts ─┬─→ neuron 1 ─┐
          ╳              ├─→ fraud score
history  ─┴─→ neuron 2 ─┘
\`\`\`

An **artificial neural network (ANN)** connects these calculations. Why bother with the activation? Multiply a number by 2, then by 3, and you could have multiplied by 6 once. Entire layers of weighted sums and biases also collapse into one such calculation. ReLU introduces a bend at zero. Combining many bends lets the model represent more complicated relationships.

Choose the output for the task. A **sigmoid** squeezes a score between 0 and 1 for a two-class probability estimate. **Softmax** converts several scores into probabilities adding to 1 for competing categories. A plain numeric output can predict roll sales. With many layers, an image model may learn edges, then shapes, then objects. Learning useful intermediate features this way is called **representation learning**.

But we guessed those weights. How does the model discover better ones?`],
        ["Backpropagation · which weight should change?", `Go back to the kitchen and make the network as small as possible. One neuron predicts the extra rolls needed for events. The input x is the number of events, the weight w is the predicted extra rolls per event. Use no bias and no activation for this numeric prediction.

Two events took place. Six extra rolls were sold. At w = 2 we predict 2 × 2 = 4. That's two too few. You can already tell w should increase. We'll check that the mathematics agrees.

### One prediction, one correction
Use a loss that squares the miss. A miss of −2 and a miss of +2 then hurt equally. Multiply by ½ because it makes the next calculation cleaner, without changing which weight is best.

= Loss = ½ × (prediction − target)² = ½ × (4 − 6)² = 2

Imagine turning the weight up a tiny amount. Will loss rise or fall, and how fast? That rate of change is the **gradient** here. Work backwards through the two links.

1. **Prediction → loss.** For half the squared error, the slope with respect to the prediction equals prediction minus target. The square contributes a factor of 2 which cancels the half. Here the slope is 4 − 6 = −2. Increasing the prediction a little reduces loss.
2. **Weight → prediction.** Prediction is w × 2. Turning w up by 0.01 raises the prediction by 0.02. The multiplier is 2.
3. **Combine the links.** Each unit of weight change affects the prediction twice as much, so the loss slope with respect to w is −2 × 2 = −4. Multiplying linked rates of change is the **chain rule**.

**Backpropagation** computes gradients by following these dependencies backwards. **Gradient descent** uses them to update weights. To go downhill, subtract the gradient multiplied by a small step size called the **learning rate**.

= New weight = old weight − learning rate × gradient
= 2 − 0.1 × (−4) = 2.4

Subtracting a negative raised the weight, just as we expected. The new prediction is 2.4 × 2 = 4.8. New loss is ½ × (4.8 − 6)² = 0.72. We haven't reached 6, but we've reduced the penalty from 2 to 0.72.

### How this scales to a network
A hidden neuron can affect the loss along several paths. Add the contributions returning along those paths and multiply by the slope of the neuron's activation. Multiply the resulting signal by each incoming input to find its weight gradient. The same reasoning now assigns part of the correction to each connection.

A **forward pass** produces predictions. The loss compares them with answers. A **backward pass** computes gradients. The optimiser updates weights. Repeat using small batches of examples. One trip through all training examples is an **epoch**.

An enormous step can jump past a good value. Too many updates can also improve training scores while validation gets worse. **Early stopping** keeps a model from before that decline. **Dropout** temporarily switches off randomly chosen units during training so the network learns to rely less on particular connections.

Our first neuron used just a straight-line prediction. For simple sales problems that may be all we need. Unit 3 shows how to find the best line directly, then considers what to do when the answer is a category.`]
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
      why: "The canteen now takes delivery orders. How many rolls should we prepare, and which customers should we warn about a delay? Those two questions need different kinds of answers.",
      lessons: [
        ["Regression · why this line and not another?", `In Unit 2 we predicted extra sales using the number of events. We tried changing one weight to reduce a mistake. Suppose we have three days of records. Can we find the best straight line for all three at once?

| Events x | Extra rolls sold y |
| 1 | 2 |
| 2 | 3 |
| 3 | 7 |

From one to two events sales rose by 1. From two to three they rose by 4. A straight line has to rise by the same amount each step, so it can't pass through all three dots. We need to decide what “best” means.

= Prediction ŷ = a + bx

Imagine plotting events across a page and sales up the page. The **intercept a** is where the line starts at x = 0. The **slope b** is how much higher the line goes when x increases by 1. A neuron would call these the bias and the weight. In simple **linear regression** we fit these two numbers to predict a quantity.

The vertical gap between a dot and the line, actual y minus prediction ŷ, is a **residual**. One dot a unit above and another a unit below give residuals +1 and −1. Adding them gives zero even though both predictions missed. Squaring them gives 1 + 1 = 2. **Least squares regression** chooses the line with the smallest total of these squared gaps.

### Find the slope with a table
The average x is (1 + 2 + 3) ÷ 3 = 2. The average y is (2 + 3 + 7) ÷ 3 = 4. A least-squares line with an intercept passes through this centre, (2, 4). Otherwise we could shift it up or down to balance the residuals and reduce the total squared error.

Measure each dot from the centre. When x and y both rise or both fall relative to their averages, their differences multiply to a positive number. That's evidence for an upward slope.

| x | y | x − 2 | y − 4 | Multiply differences | Square x difference |
| 1 | 2 | −1 | −2 | 2 | 1 |
| 2 | 3 | 0 | −1 | 0 | 0 |
| 3 | 7 | 1 | 3 | 3 | 1 |
| Total | | | | 5 | 2 |

= Slope b = sum of products of differences ÷ sum of squared x differences
= b = 5 ÷ 2 = 2.5

Why divide by the last column? If the dots lay exactly on the line, each y difference would equal b times its x difference. Multiplying by the x difference would give b times its square. Dividing the totals recovers b. When the dots miss the line, the same ratio gives the least-squares compromise.

To find a, make the prediction equal 4 at x = 2. That gives 4 = a + 2.5 × 2, so a = −1.

= ŷ = −1 + 2.5x

At 1, 2 and 3 events, the line predicts 1.5, 4 and 6.5 extra rolls. An average prediction can be fractional even though the cook prepares whole rolls. At 4 events it predicts 9. Be careful outside the range you observed. At zero events the model predicts −1, a reminder to check whether a line makes sense beyond these data.

### What if both weather and events matter?
**Multiple linear regression** gives each feature its own coefficient. For a separate example, predict total sales as 20 + 10 × events − 4 × rain, with rain coded 1 if wet and 0 if dry. For two events in rain you get 20 + 20 − 4 = 36. The dry-day prediction is 40. Holding event count fixed, the model predicts four fewer sales in rain. That comparison alone cannot prove rain caused the change.`],
        ["How to score the line and stop it chasing noise", `Our predicted extra sales were 1.5, 4 and 6.5. Actual values were 2, 3 and 7. Subtracting gives residuals 0.5, −1 and 0.5. How good is that? It depends on what the cook wants to know.

**How far off are we on an ordinary prediction?** Ignore the signs and average the sizes. That's **mean absolute error (MAE)**, (0.5 + 1 + 0.5) ÷ 3 ≈ 0.67 rolls.

**What if a big miss hurts much more?** Square first. The total is 0.25 + 1 + 0.25 = 1.5. Divide by three for **mean squared error (MSE)** of 0.5. Its units are rolls squared, which are hard to picture. Taking the square root gives the **root mean squared error (RMSE)**, √0.5 ≈ 0.71 rolls.

**Did the events column help?** Without it we could always predict the mean, 4. The squared misses would be 4, 1 and 9, totalling 14. The fitted line leaves only 1.5 of that 14. The fraction removed is the **coefficient of determination**, R².

= R² = 1 − model squared error total ÷ mean predictor squared error total
= 1 − 1.5 ÷ 14 ≈ 0.893

The line accounts for roughly 89.3% of the variation in these three observations. That's an in-sample comparison. We still need to test on other days.

### Why accept a little more training error?
Give the model fifty weak clues and it might assign large, opposing weights that just happen to cancel on the training days. On a new day that balance can disappear. This is another way to overfit.

A **loss** scores a single answer. A training **cost** or objective combines losses and may add a penalty for the size of the weights. This is how **regularisation** can make an apparently worse training fit a better choice for future days.

Suppose two coefficients are 3 and −4. After putting features on comparable scales we could charge for them in two different ways.

| Penalty | How to count the two weights | Effect |
| Ridge, L2 | 3² + (−4)² = 25 | Shrinks large weights smoothly, usually keeps both features |
| LASSO (least absolute shrinkage and selection operator), L1 | 3 + 4 = 7 using absolute sizes | Can push a weak weight exactly to zero, dropping that feature |

Why does L1 drop features? Shrinking a weight from 0.01 to 0 cuts the absolute penalty by 0.01 but the squared penalty by only 0.0001. L1 continues to exert pressure right up to zero. When many weights are zero the model is **sparse**. If two features say almost the same thing, which one survives can change with the sample.

Multiply the chosen penalty by a strength **λ** (lambda) before adding it to the fitting cost. Usually the intercept is excluded. Try different strengths on validation data. If λ is enormous, even useful clues can be suppressed. That is **underfitting**.

### A warning is a different kind of prediction
Now the cook wants to warn customers who may receive a late order. A straight-line output could be −2 or 1.7, impossible values for a probability. **Logistic regression** takes a weighted score z and applies the sigmoid from Unit 2. It turns any score into a number between zero and one.

= p = 1 ÷ (1 + e⁻ᶻ)

Here e is a constant about 2.718. At z = 0 the power is 1, so p = ½. Higher scores increase the estimated probability. Choose a **threshold**, say 0.5, and warn when p is at least that high. Training often uses **cross-entropy loss**, which penalises a wrong answer more strongly when the model was very confident.

That gives us one classifier for late orders. Next we’ll try other ways of using the same clues, including drawing a dividing line on a graph.`],
        ["KNN · what happened to similar orders?", `A new order comes in. Two meals are ahead of it and the destination is two distance units away. Instead of estimating coefficients, you could pull out three similar past orders and check whether they arrived late. That's **k-nearest neighbours (KNN)**. The number k says how many neighbours count.

Call late orders A and on-time orders B. Each point records two clues, queue size and distance. For this exercise assume their units are already comparable. Our new point is (2, 2).

### Find the label of (2, 2) with k = 3
1. Compute the two coordinate gaps to each training point.
2. Square each gap, add, then take the square root. This is Euclidean distance.
3. Sort smallest first. Compare squared distances directly if only the ranking matters.
4. Count votes in the first three rows.

| Point | Label | Squared distance | Distance |
| (2, 3) | A | 0² + 1² = 1 | 1 |
| (1, 1) | B | 1² + 1² = 2 | 1.41 |
| (4, 2) | A | 2² + 0² = 4 | 2 |
| (5, 6) | B | 3² + 4² = 25 | 5 |

Look at the last row. From (2, 2) to (5, 6) you move 3 across and 4 up. That's a right triangle. Its straight-line distance is √(3² + 4²) = 5. A square root can't change which distance is smaller, so sorting the squared column is enough.

For k = 3 the votes are A, B, A. Predict **late**. The fourth order arrived on time despite its long queue and distance. It gets no vote here. For **KNN regression**, we could instead average the delivery times of the three neighbours.

### What exactly counts as near?
For gaps (3, 4), Euclidean gives 5 while Manhattan adds absolute gaps and gives 7. For gaps (6, 0) both give 6. So the closer point reverses. If direction matters more than size, use cosine distance. Unit 8 shows why this helps us compare film preferences. Standardise features so an amount in rupees cannot overwhelm a day count by scale alone.

With k = 1 a single misrecorded order could decide our answer. With k = 4 all four orders vote, so we get a 2–2 tie wherever the new order sits. On a larger dataset with a clear majority, letting everyone vote always gives that majority. Choose k by comparing on held-out examples. An odd number avoids a tied vote between two classes with equal vote weights.

KNN stores the examples and does most of its work when a query arrives, hence **lazy learning**. Its stored representation grows with the training set rather than being summarised by a fixed number of fitted coefficients, hence **non-parametric**. The setting k is chosen by us, a **hyperparameter**. KNN can follow irregular local patterns but may require a lot of storage and searching.

What if we don't have coordinates at all? The delivery manager might only have a count of late orders and a record of whether it rained. We can still learn from those counts.`],
        ["Bayes · which cases should you count?", `The manager tells you, “It rained during 60% of our late deliveries.” It's raining right now. Is there a 60% chance your order will be late?

| Last 100 orders | Rain | Dry | Total |
| Late | 12 | 8 | 20 |
| On time | 18 | 62 | 80 |
| Total | 30 | 70 | 100 |

The manager started with the 20 late orders. Of those, 12 were rainy. That's 12/20 = 60%. You are starting with the 30 rainy orders. Of those, 12 were late. That's 12/30 = **40%**.

The same 12 orders appear in both answers. What changed was the set you were allowed to count. That's **conditional probability**. The condition after “given” tells you which cases stay in the denominator.

= P(A given B) = P(A and B) ÷ P(B)

P means probability. Let A mean late and B mean rain. You can find the chance of both events by first taking the fraction late, then the fraction of those that were rainy. The result is (20/100) × (12/20) = 12/100. Substitute that into the top of the fraction.

= P(A given B) = P(B given A) × P(A) ÷ P(B)
= P(late given rain) = 0.60 × 0.20 ÷ 0.30 = 0.40

This is **Bayes’ theorem**. Before looking outside, the chance of a delay was 20%, the **prior**. Rain is more common among late deliveries than among all deliveries, so observing rain raises the estimate to 40%, the **posterior**. The chance of seeing the clue under a proposed class, here how often it rains among late orders, is its **likelihood**.

### Use two clues when the combined count is missing
Consider a new batch of ten deliveries. You know how many in each class had rain and how many had a long queue. You have lost the count of how many had **both**.

| Class | Total | Rain | Long queue |
| Late | 4 | 3 | 4 |
| On time | 6 | 1 | 2 |

The **Naive Bayes** shortcut assumes the clues are independent **within each class**. For example, among on-time orders, it assumes learning that it rained doesn't change the chance of a long queue. This lets us multiply the two separate clue probabilities to estimate their joint probability.

For a rainy order with a long queue, start with each class's share of the whole batch, then multiply by its two clue fractions.

= Late score = 4/10 × 3/4 × 4/4 = 0.30
= On-time score = 6/10 × 1/6 × 2/6 ≈ 0.0333

Both would be divided by the same probability of seeing the clues. For choosing the larger answer, that division can't change the winner. Predict late. To turn scores into probabilities, divide each by their sum. The late probability is 0.30 ÷ (0.30 + 0.0333…) = 90% under the model.

**What could go wrong?** Rain might create the long queue. Treating related clues as independent could count the same evidence twice. Also, no late order in this batch had a short queue. A zero factor would wipe out the whole late score for a future short queue. **Laplace smoothing** adds one count to each possible value. With two queue lengths and four late cases, the short-queue fraction becomes (0 + 1) ÷ (4 + 2) = 1/6.

### Try the 2024–25 probability table
Page 2 of the archived paper gives eight observations. Its numbering is unclear. Here is a Naive Bayes solution using the counts for a green, tall, two-legged case with no smell. Each column counts how many examples within that species match just that feature.

| Species | Total | Green | Two legs | Tall | No smell |
| M | 4 | 2 | 1 | 1 | 1 |
| H | 4 | 1 | 4 | 2 | 3 |

- M score = 4/8 × 2/4 × 1/4 × 1/4 × 1/4 = 1/256.
- H score = 4/8 × 1/4 × 4/4 × 2/4 × 3/4 = 3/64 = 12/256.
- The common denominator cancels. H has 12 shares and M has 1, so P(H given the clues) = 12/13 ≈ 92.3% and P(M given the clues) = 1/13 ≈ 7.7%. Predict H using unsmoothed counts.

> Denominator trick. Priors divide by all rows. Likelihoods divide by rows in that class. Posteriors divide each score by the sum of scores.`],
        ["ID3 · which question should you ask first?", `Naive Bayes combined the available clues. A decision tree can do something different. It can ask about rain first, then only ask about the queue when the first answer leaves doubt. How should it decide what to ask first?

Try a fresh set of six deliveries. Three were late and three arrived on time. You're allowed to check just one field before guessing.

| Question | First branch | Second branch |
| Was it raining? | Rain, 3 late and 0 on time | Dry, 0 late and 3 on time |
| How did they pay? | Cash, 2 late and 2 on time | Card, 1 late and 1 on time |

Rain settles the answer for every order here. Payment leaves you with the same 50–50 uncertainty you had before. The **ID3** (Iterative Dichotomiser 3) algorithm makes exactly this comparison using numbers.

### Put a number on uncertainty
**Entropy** measures how mixed the labels are. For two classes it's 0 when every answer agrees and 1 bit at an even split. The symbol H here means entropy.

= H = − sum of p × log₂(p) over classes with nonzero proportions

For a half-half split each p is 0.5. The expression log₂(0.5) means “what power of 2 gives 0.5?” It's −1 because 2⁻¹ = ½. The two terms give −[0.5 × (−1) + 0.5 × (−1)] = 1. If everyone agrees, the only term uses log₂(1) = 0.

**Information gain** is uncertainty before asking minus the uncertainty left afterwards. Weight each branch by its share of orders. A branch with four orders matters twice as much as one with two.

= Gain for rain = 1 − [(3/6 × 0) + (3/6 × 0)] = 1
= Gain for payment = 1 − [(4/6 × 1) + (2/6 × 1)] = 0

Pick the higher gain. Rain becomes the first question, the **root**. Its answers lead down **branches** to the final predictions, called **leaves**. Our whole tree is “rain → late, dry → on time”.

For a less tidy split of three positives and one negative, use −0.75 × log₂(0.75) − 0.25 × log₂(0.25) ≈ 0.811 bits. If needed, obtain log₂(x) by dividing log(x) by log(2).

When a branch is still mixed, repeat the comparison with the remaining features inside that branch. Stop when the group is pure or no useful split remains. In a mixed terminal group predict its majority. If a branch has no examples, use the parent majority.

Why not split on order ID? Every unique ID would have a perfect one-order leaf. That is Ravi's date lookup from Unit 1 all over again. Information gain can favour features with many distinct values. This property is called **high cardinality**. Exclude useless identifiers, limit depth or cut back unreliable branches (**pruning**) and test on new orders.`],
        ["SVM · how much room is there for error?", `Put queue length and travel distance on a graph again. Mark late orders A and on-time orders B. Imagine a dataset where several straight lines separate the two kinds perfectly. A line that almost touches an A will change its decision if the measurement moves just a little. A line with a wide gap on each side gives us more room.

A **support vector machine (SVM)** looks for a separating boundary with a wide **margin**. Imagine sliding the edges of a road outwards until each side touches the nearest orders. The central line is the decision boundary. The points holding the edges in place are the **support vectors**. Moving a faraway point a little may leave the line unchanged. Moving one of these points can rotate it.

\`\`\`
A  A  a    |    b  B  B
 A  A a    |    b    B
      ↑    ↑    ↑
   support | support
        boundary
\`\`\`

### Read the equation as a decision
In two dimensions a straight boundary is a line. In three it's a plane. **Hyperplane** is the general name. Compute a score w·x + b. The dot means multiply each feature by its weight and add the products. Then add the bias b. This is the very calculation our neuron made.

If the score is positive choose A, if negative choose B. The boundary is where the score is zero. For example, with score queue + distance − 5, the order (2, 2) scores −1 and (3, 2) sits on the line. This example explains the sign rule. Learning an SVM determines the actual weights and bias from data.

In the usual scaling the two supporting planes have scores +1 and −1. The full margin width is 2 divided by the length of the weight vector w. For weights (1, 1) that length is √(1² + 1²) = √2. So if our example score is in this scaling, the width is 2 ÷ √2 ≈ 1.41 units. A **hard margin** requires perfect separation. Real data may overlap, so a **soft margin** lets points fall inside the gap or on the wrong side at a cost. Larger C puts more weight on avoiding violations. Some violating points can also be support vectors.

What if A points surround a patch of B points? A single line can't enclose that patch. A **kernel** is a way to compute similarity as if the data had richer features. Polynomial and radial basis function (RBF) kernels can give a curved boundary in the original plot.

### Scores and decisions are different
KNN can vote, Naive Bayes can estimate probabilities, a tree can follow a branch and an SVM can use the sign of a score. A **discriminant function** gives each class a score for an input. Pick the highest. Where leading scores tie, the choice can change. That is a **decision surface**. An SVM score by itself isn't a probability.

If wrong decisions cost the same and the class probabilities are known, pick the most probable class. But remember the payment alarm from Unit 2. Missing a fraud may be far worse than requesting an extra check. **Statistical decision theory** tells us to compare the average cost of our possible actions.

If fraud probability is 0.2, missing fraud costs 100 and falsely flagging an honest sale costs 5, then ignoring costs 0.2 × 100 = 20 on average. Flagging costs 0.8 × 5 = 4. With correct decisions free, flag it even though fraud is less likely.

We now have a reason to warn even at a low probability. How do we check what a warning system does in practice?`],
        ["Confusion matrix · which mistakes does the score hide?", `Suppose the canteen tests a new alarm on 100 payments. Ten really were fraud. The alarm caught eight of those ten. It also stopped four honest customers.

Draw two rows for what really happened and two columns for what the alarm predicted. Which case do we want to detect? Fraud. We call that the **positive** class. An alarm is a positive prediction. “True” means the prediction was right.

| Actual outcome | Alarm raised | Cleared |
| Fraud | True positive (TP) = 8 | False negative (FN) = 2 |
| Honest | False positive (FP) = 4 | True negative (TN) = 86 |

This **confusion matrix** accounts for everyone. Ten minus eight gives two missed frauds. Ninety honest payments minus four false alarms gives 86 correct clearances.

### Same eight successes, different questions
The manager asks, “Of all payments, how many decisions were right?” Add the two correct cells. **Accuracy** = (TP + TN) ÷ total = 94/100 = 94%.

A cashier facing an alarm asks, “How much can I trust this warning?” Read down the **alarm column**. There were twelve alarms and eight were correct. **Precision** = TP ÷ (TP + FP) = 8/12 ≈ 66.7%.

The investigator asks, “How much fraud did we catch?” Read across the **fraud row**. There were ten frauds and we caught eight. **Recall**, also called sensitivity or true positive rate, is TP ÷ (TP + FN) = 8/10 = 80%.

**F1** combines precision and recall using their harmonic mean. It stays low if either one is poor. For example, raising an alarm on everything gives perfect recall but only 10% precision on these payments. For the actual matrix we can use the counts directly to avoid rounding.

= F1 = 2 × precision × recall ÷ (precision + recall)
= F1 = 2 × TP ÷ (2 × TP + FP + FN) = 16/22 ≈ 72.7%

Among honest customers, **specificity** counts those correctly cleared, 86/90 ≈ 95.6%. The rest give the **false positive rate**, FP ÷ (FP + TN) = 4/90 ≈ 4.4%.

### What happens if we lower the alarm threshold?
More payments qualify for an alarm. We can catch more frauds, but we can also interrupt more honest customers. On the same records, neither recall nor the false positive rate can fall when we lower the threshold.

One confusion matrix is one setting. To draw a **receiver operating characteristic (ROC) curve**, vary the threshold. At each setting plot the false positive rate across and recall upwards. The top-left corner would catch all the fraud with no false alarms.

The **area under this curve (AUC)** also has a useful interpretation. Take one fraud and one honest payment. How often does the model give the fraud a higher score? Count ties as half. Perfect ranking gives 1, random ranking averages 0.5.

### Tiny AUC calculation
Two positives score 0.9 and 0.4. Two negatives score 0.6 and 0.1. The first positive beats both negatives. The second beats one. Out of four possible pairs, three are correct, so AUC = 0.75.

With rare fraud even a small false positive rate on a huge honest population can mean thousands of false alarms. A precision–recall curve shows directly how reliable the alarms are as we try to catch more cases.`],
        ["Cross-validation · give every method the same test", `Imagine KNN gets 90% on an easy week and a tree gets 85% during a festival. That doesn't tell us which is better. We need to compare them on the **same cases**, using a score that matches the real cost of errors.

There's another choice inside each method. Training fits a **parameter** such as a weight. We choose a **hyperparameter**, such as the neighbour count or maximum tree depth, by checking alternatives on validation examples. Trying many settings on the final test would turn it into another validation set.

### What if one validation set is unusually easy?
Put the final test away first. Suppose 100 independent examples remain for development. Make five groups of 20 called **folds**. For each candidate, rotate which group plays the part of unseen data.

| Round | Learn from | Validate on | Example accuracy |
| 1 | B C D E | A | 80% |
| 2 | A C D E | B | 85% |
| 3 | A B D E | C | 75% |
| 4 | A B C E | D | 90% |
| 5 | A B C D | E | 80% |

Each example helped train four times and was held out once. Average the five scores, (80 + 85 + 75 + 90 + 80) ÷ 5 = 82%. Reporting only round 4 would hide a lot. This is **five-fold cross-validation**. In general, k-fold cross-validation trains on k − 1 groups at a time and checks on the remaining one. Here k counts groups. It has no connection to how many neighbours KNN uses.

Choose a setup using the validation results. Fit it again with all the development rows. Finally evaluate on the untouched test examples.

**Protect the meaning of unseen.** For a new-customer prediction, keep all orders by one customer in the same group. For a future-sales forecast, learn on earlier dates and check later dates. For an appropriate random classification split, stratify to keep similar class proportions. Learn missing-value replacements, scaling and feature selection within each training fold. Resample only that training portion.

Cross-validation can reveal a problem but doesn't fix it. Suppose a tree scores 99% on the rows it learned from and only 70% on held-out rows. Do we need a deeper tree, a simpler one or several trees together?`]
      ],
      recap: ["KNN votes by distance. Naive Bayes multiplies class-conditional likelihoods by a prior.", "ID3 asks the question giving the largest drop in entropy. SVM maximises the margin.", "Precision starts at predicted positives. Recall starts at real positives.", "L1 can remove features. L2 shrinks weights. Validation chooses the strength.", "Least squares minimises squared misses. Logistic regression estimates class probability."],
      quiz: [
        ["Two points are (3, 2) and (4, 1). What is their Euclidean distance?", "√[(4 − 3)² + (1 − 2)²] = √2 ≈ 1.414."],
        ["For TP = 6, FP = 2 and FN = 4, find precision, recall and F1.", "6/8 = 75%, 6/10 = 60% and 12/(12 + 2 + 4) ≈ 66.7%."],
        ["Why does Naive Bayes multiply probabilities?", "It assumes feature values are independent conditional on the class. It also multiplies by the class prior."],
        ["A parent has entropy 0.811 bits. Two equally large children have entropy 0 and 1. What is the gain?", "The children average half a bit because each contains half the examples. Gain = 0.811 − (0.5 × 0 + 0.5 × 1) = 0.311 bits."],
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
      why: "A tree gets 99% of its training decisions right but only 70% on new orders. Before we change the algorithm, what kind of mistake are we trying to fix?",
      lessons: [
        ["Would a different training sample change the answer?", `Imagine we know, from a long history, that a particular kind of lunch order takes 20 minutes on average. Give three teams different samples of earlier orders and ask each to fit the same kind of model. Then show them exactly the same new order.

| Method | Three predictions in minutes | What you notice |
| A | 12, 13, 14 | The answers agree with each other but are consistently early |
| B | 10, 20, 30 | Their average is right but the answer depends heavily on who trained it |

A illustrates **bias**. Over many possible training sets the model's average prediction systematically misses the true average. A straight line fitted to a sharply curved relationship can do this. This meaning of bias differs from the adjustable starting number in a neuron.

B illustrates **variance**. The fitted prediction changes a lot when the training data changes. A deep tree might change its first split because a few extra rows arrive. The next splits can then change too.

Even if we always predicted 20, an unexpected traffic jam could make one delivery take 28 minutes. Random variation that the available inputs cannot explain is **irreducible noise**. With squared loss, the expected prediction error at a given input can be written as

= squared bias + variance + irreducible noise

This is why the remedy depends on the mistake. More flexibility may reduce bias but make the model more sensitive to the sample. Look at the training and validation errors for clues.

| Training error | Validation error | Likely problem | Useful action |
| High | High | Underfitting, often high bias | Richer features, more flexible model, weaker penalty |
| Low | Much higher | Overfitting, often high variance | More representative data, regularise, prune, stop early or average models |
| Low | Similarly low | Promising fit | Check leakage and evaluate on test set |

Before diagnosing that 99% versus 70% gap, check whether the new orders came from a different population. A change in delivery zone can cause poor results even with a reasonable model. If the split is fair, the gap suggests overfitting. Pruning a tree means cutting back unreliable branches. Another possibility is to combine trees.

**Model selection** is choosing a method and its settings using validation results. **Model assessment** is estimating the chosen method’s future performance using fresh cases. Use the same folds and a suitable measure when comparing candidates, for example MAE for minutes, the cost of mistakes for warnings, or how well groups are separated for unlabelled customers. If two methods perform similarly, the one the kitchen can explain may be a better choice.`],
        ["Bagging, random forests and boosting · why combine trees?", `Look at method B again. Its errors were −10, 0 and +10. The **average** prediction of 20 cancelled those errors. Method A also had three predictions but averaging them still gave 13. That is the reason to care about **diversity**. Ten copies of the same mistake buy us nothing.

A collection of models that makes a combined prediction is an **ensemble**. For delivery time, average the numbers. For “late or on time”, let each tree vote or average its predicted probabilities. A weighted average lets some predictions count more. Give predictions 10 and 20 weights 0.7 and 0.3 to get 0.7 × 10 + 0.3 × 20 = 13.

### Bagging · how do we get different trees from one notebook?
Write the four training orders A, B, C and D on slips. Draw one, copy its letter and **put it back**. Draw four times. You might get B, B, D, A. You have a training set of the same size, but B counts twice and C is missing. Sampling this way is called **bootstrap sampling**, or sampling with replacement.

Draw a fresh sample for every tree, fit the trees independently and combine their predictions. This is **bootstrap aggregating**, shortened to **bagging**. Different samples give unstable trees different branches. When the mistakes don't all move together, averaging reduces variance.

Order C was **out of bag** for the first tree. To check the ensemble's guess for C, combine only those trees that never trained on C. Repeat for the other rows to obtain an out-of-bag error estimate.

### Random forest · what if every tree starts the same way?
If rain is by far the strongest clue, even different samples might produce nearly identical trees. A random forest adds a second source of variety. At each split, draw a random subset of features and pick the best split available among those features. One node might choose between rain and distance. Another might have to consider queue length instead. This reduces the tendency of the trees to make the same errors.

### Boosting · what if the trees keep missing the same orders?
Suppose a very small tree gets ordinary orders right but keeps missing late orders during festivals. Instead of training the next small tree independently, make those misses matter more. A simple model that does a little better than chance in the relevant setting is often called a **weak learner**. Boosting combines many such learners into a stronger one.

**AdaBoost** raises the relative training weights of misclassified cases, so the next learner pays more attention to them. The final decision is a weighted vote. **Gradient boosting** trains the next model to supply a correction that reduces loss. For squared loss the correction target is the residual. If the current prediction is 10 and the next tree predicts a correction of +4, a learning rate of 0.25 adds just one minute, giving 11. Later trees work on the errors that remain.

| | Bagging | Boosting |
| Training | Independent, can run in parallel | Sequential corrections |
| Data | Bootstrap samples | Reweighted examples or new targets |
| Main strength | Often lowers variance | Often reduces bias |
| Risks | Extra memory, correlated models | Noise, too many rounds |

If a printed question says “compare”, explain why training order differs. Bagged trees can train together because each needs only a sample. A boosted tree needs to know how its predecessors failed.`],
        ["Bayesian inference · how much weight should each model get?", `We gave two delivery-time predictions weights of 0.7 and 0.3. Where might weights like that come from? In Unit 3 we revised the probability of a late delivery after seeing rain. We can also revise our confidence in **which model** explains the evidence.

Imagine two candidate explanations for delivery times, A and B. Initially we consider them equally plausible. We observe a particular event, such as a delivery taking under 15 minutes. Model A gave this event probability 0.8 and B gave it 0.2.

| Candidate | Prior | Likelihood of the observed event | Product | Posterior |
| A | 0.5 | 0.8 | 0.40 | 0.40 ÷ 0.50 = 0.8 |
| B | 0.5 | 0.2 | 0.10 | 0.10 ÷ 0.50 = 0.2 |

This is the same Bayes calculation. Multiply the starting belief (**prior**) by how well each candidate explains the observation (**likelihood**). Divide by the sum of the products so the revised probabilities (**posteriors**) add to one.

If A predicts 10 minutes for the next order and B predicts 20, **Bayesian model averaging** gives 0.8 × 10 + 0.2 × 20 = 12 minutes. We retained both candidates and accounted for our uncertainty.

### What if the exam asks us to choose just one?
**Maximum likelihood estimation (MLE)** picks the parameter value that makes the observed data most likely. **Maximum a posteriori (MAP)** estimation picks the value with the highest posterior, taking the prior into account. To see why they differ, suppose A started at 0.1 and B at 0.9. The likelihood still favours A, but the products are 0.08 against 0.18. MAP favours B.

Drawing conclusions about unknown quantities from observations is **statistical inference**. You may also see “inference” used for running a trained model to predict a new case. The context tells you which meaning applies.

### When clues are related
Rain can make a road wet, and a wet road can delay a delivery. How could we write down these dependencies without listing every combination from scratch?

= Rain → Wet road → Delay

A **Bayesian network** uses a node for each variable. An arrow identifies a parent whose value is used in the next variable's probability table. Arrows cannot lead back to their starting point. The technical term is **directed acyclic graph**.

In this simplified network, once we know the road condition, the rain variable adds no further information about delay. That's an assumption of this graph. It could fail if rain also reduced visibility independently of the wet road.

= P(rain, wet, delay) = P(rain) × P(wet given rain) × P(delay given wet)
= 0.3 × 0.8 × 0.5 = 0.12

So the model gives a 12% chance of seeing all three together. We can also work backwards from a delay to update beliefs about the road. An arrow alone doesn't prove a cause.`],
        ["EM · learn when part of the answer is missing", `The canteen still has last month's bills, but the column showing **individual order** or **group order** has been lost. A plot of the amounts has two peaks, one near ₹50 and another near ₹200. A ₹110 bill could be either. Can we estimate the typical bill for each kind of order without pretending we know the missing labels?

If we had the labels, we'd simply average the bills in each group. If we knew each group's typical amount and spread, we could judge how well a bill fits each group. Each calculation seems to need the other one. **Expectation–Maximisation (EM)** handles this by alternating between them, starting from a guess.

### First, a model of how the bills arise
Imagine a customer is an individual with probability 0.7 or a group with probability 0.3. Their amount varies around the average for their type. We call each possible source a **component** and its share of orders its **mixture weight**.

\`\`\`
choose a component by its weight
         ↙                 ↘
  individual (70%)      group (30%)
    draw amount         draw amount
         ↘                 ↙
         observed amount
\`\`\`

A **Gaussian mixture model (GMM)** uses a bell-shaped curve for each source. A curve's mean locates its centre and its variance describes its spread. For several features together a covariance matrix describes how they vary together. The mixture weights sum to 1.

A curve's height at a particular amount is its **density**, a measure of how concentrated values are around there. To get the combined density, multiply each curve's height by its mixture weight and add. This is a **generative model** because we could use it to create plausible new examples by first picking a type and then drawing an amount.

### One trip around the loop
1. **Initialise.** Guess the shares, centres and spreads. The peaks in the plot give us somewhere to start.
2. **E-step.** Estimate which component was responsible for each bill. For a particular bill, suppose weight × density gives scores 0.12 and 0.03. Divide by their sum, 0.15. The first source gets 0.8 of the responsibility and the second gets 0.2. These are probabilities about the hidden label.
3. **M-step.** Use those responsibilities as fractional counts to update each curve. Bills with a high responsibility for the first source pull its centre more strongly.
4. Repeat. The new curves change the responsibilities, which in turn change the curves. Stop when the improvement in likelihood becomes negligible.

To see the M-step arithmetic, use just two bills, ₹40 and ₹100. Suppose the first component gets responsibilities 0.8 and 0.2 respectively. Together that is one effective bill out of two.

= New mixture weight = (0.8 + 0.2) ÷ 2 = 0.5
= New mean = (0.8 × 40 + 0.2 × 100) ÷ (0.8 + 0.2) = ₹52

Its centre is closer to ₹40 because that bill counted four times as much. Update its variance by taking the same weighted average of squared distances from ₹52. Refit the second component using the remaining shares.

Exact EM never decreases the observed-data likelihood at a valid update. Different starting guesses can still end at different local solutions. A local solution can beat nearby guesses yet still be worse than an answer found from another starting point. For a fixed number of components the number of fitted parameters stays fixed as more bills arrive. This makes the GMM **parametric**, unlike KNN which keeps the examples.

Here we treated bills as independent. But consider the weather behind those delivery delays. If today is rainy, tomorrow may be more likely to be rainy too. We now need a model in which the **order** of hidden states matters.`]
      ],
      recap: ["A repeatable wrong shape suggests bias. Unstable predictions suggest variance.", "Bagging resamples rows. A forest adds random feature subsets per split.", "Boosting corrects previous errors in sequence.", "In EM, the E-step estimates the share of each bill belonging to each group. The M-step uses these shares to update the groups.", "Likelihood times prior gives an unnormalised posterior."],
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
      why: "Yesterday you saw someone carry an umbrella. Today they came in without one. You work in a windowless kitchen. What can you work out about the weather on those two days?",
      lessons: [
        ["What changes when yesterday matters?", `Cover the dates in the sales notebook and shuffle the pages. You can still work out the average number of rolls sold. But you've lost any way to tell whether business is growing or whether Mondays are different from Sundays. When order matters, we have a **sequence**. Measurements in time order make a **time series**. A long-term rise is a trend. A repeating weekly pattern is seasonality. When testing a forecast, learn from the earlier pages and predict the later ones.

Now imagine rain tends to last for several days. Knowing today's weather helps predict tomorrow's. To keep the maths manageable, assume that **once we know today’s actual weather**, knowing yesterday's gives no extra help for tomorrow. That's the first-order **Markov assumption**. A system moving between states this way is a Markov chain.

### Two rows tell the whole story
In our kitchen we can't see the weather. We only see whether the same customer carries an umbrella. Some people carry one even on a sunny day. So the umbrella is evidence, never proof.

\`\`\`
hidden       weather 1 → weather 2 → weather 3
                 ↓           ↓           ↓
observed      umbrella    no umbrella  umbrella
\`\`\`

The top row is the **hidden state** we want to infer. Each state produces a visible clue called an **observation** or **emission**. The combination is a **Hidden Markov Model (HMM)**. It extends Unit 4's idea of a hidden source. Here the hidden sources are linked across time.

To draw one in an exam, label three kinds of probabilities.

- **π, the starting probabilities.** With no earlier day in the example, how likely is each kind of weather on day 1?
- **A, the transition matrix.** Follow a horizontal arrow. Given today's state, what's the probability of each state tomorrow? A matrix is just a table of numbers.
- **B, the emission matrix.** Follow a downward arrow. Given today's state, how likely is each clue? In this basic model the current state alone determines the probabilities of its observations.

The weather can remember yesterday through its state. An umbrella sighting is an imperfect report of that state. That distinction is why earlier sightings remain useful even under the Markov assumption.`],
        ["Forward or Viterbi · add the paths or keep the best?", `Use two states, rain (R) and sun (S). On day 1 give each a 0.5 chance. From either state, give staying in the same weather a 0.75 chance and switching a 0.25 chance. An umbrella appears with probability 0.8 in rain and 0.2 in sun.

We see an umbrella on day 1 and **no umbrella** on day 2. Fill in the opposite probabilities now. No umbrella has probability 1 − 0.8 = 0.2 in rain and 1 − 0.2 = 0.8 in sun.

### Trace one explanation before using an algorithm
Suppose it rained and then turned sunny. Four things have to happen along this path.

1. Start rainy, 0.5.
2. See the umbrella in rain, 0.8. The score so far is 0.5 × 0.8 = 0.4.
3. Switch to sunshine, 0.25.
4. See no umbrella in sunshine, 0.8.

Multiply along the path to get 0.4 × 0.25 × 0.8 = 0.08. This is the probability of **that weather path and those observations together**. If instead we start sunny with an umbrella, the day 1 score is 0.5 × 0.2 = 0.1. Here are all four possibilities.

| Path | Product | Score |
| R → R | 0.4 × 0.75 × 0.2 | 0.060 |
| R → S | 0.4 × 0.25 × 0.8 | 0.080 |
| S → R | 0.1 × 0.25 × 0.2 | 0.005 |
| S → S | 0.1 × 0.75 × 0.8 | 0.060 |

### Question 1 · how likely were these observations?
Any of the four paths could have produced them. The paths are mutually exclusive, so **add** their scores. The **forward algorithm** keeps a running total for each possible ending state.

= Ending rainy = 0.060 + 0.005 = 0.065
= Ending sunny = 0.080 + 0.060 = 0.140
= Probability of umbrella then no umbrella = 0.065 + 0.140 = 0.205

### Question 2 · which weather path explains them best?
Now we want just one path. In **Viterbi**, keep the **largest** incoming score for each state and note which previous state produced it. Rain keeps 0.060 from rain. Sun keeps 0.080 from rain. The larger final score is 0.080 at sun. Follow its saved arrow backwards. The path was **rain → sun**.

Why is the answer only 0.080 if we've already seen those umbrellas? That score still includes the chance of seeing them. As in Bayes, restrict the denominator to cases with those observations. The winning path's share is 0.080 ÷ 0.205 ≈ 39%. A single explanation can beat every rival without holding a majority.

For three days, reuse the two ending scores and extend each by one transition and one emission. For every new state, combine the incoming routes by sum (forward) or maximum (Viterbi). There's no need to list all the full paths again. At each of T times, each of N states can have N predecessors. This is why the usual dense computation takes O(TN²) work.`],
        ["Can today’s clue change yesterday’s answer?", `After the first umbrella alone, the rain score was 0.4 and sun was 0.1. So the probability of rain on day 1 was 0.4 ÷ 0.5 = **80%**. Then the customer turns up on day 2 without an umbrella. Should that make us less certain about day 1?

It should. Weather tends to persist. If day 1 was sunny, there's a good chance day 2 stayed sunny, which makes the missing umbrella easier to explain.

The **backward score** for a state tells us how likely the remaining clues are if we start from that state. Work backwards from the last day. Its score is 1 for every state because there are no future observations left to account for. Multiplying by 1 leaves the evidence unchanged.

### Explain the missing umbrella in both ways
From rain on day 1, we could stay rainy and see no umbrella (0.75 × 0.2) or switch to sun and see no umbrella (0.25 × 0.8). Add the two ways to get 0.35. Starting from sun instead gives 0.25 × 0.2 + 0.75 × 0.8 = 0.65.

| Day 1 state | Forward through day 1 | Backward for day 2 | Product |
| Rain | 0.4 | 0.35 | 0.140 |
| Sun | 0.1 | 0.65 | 0.065 |

Divide the rain product by the sum. This step, called **normalisation**, makes the two probabilities add to one.

= P(rain on day 1 given both clues) = 0.140 ÷ 0.205 ≈ 68.3%

We went from 80% to 68.3%. Notice that the denominator is exactly the observation probability from the forward calculation. That's a useful arithmetic check.

Using later evidence to revise an earlier state is called **smoothing**. Forward–backward gives a probability for each state at each time. Choosing the most probable state separately at each time needn't give the most probable complete path. Use Viterbi for that.

### What if the probabilities themselves are unknown?
This is the missing-label problem of Unit 4 again. **Baum–Welch** is EM for HMMs. Start with guesses. Forward–backward estimates how much probability belongs to each state and each adjacent pair of states. These are fractional counts, just like the individual and group orders. Use their proportions to update the starting, transition and emission tables. For example, divide the expected number of rain-to-sun transitions by the expected number of all transitions leaving rain. Repeat with the updated tables.`],
        ["From umbrellas to words · tagging and CRFs", `Consider “book a seat” and “read a book”. The word **book** is identical. The first time it describes an action, a verb. The second time it names a thing, a noun. Looking at one word alone loses a clue.

In **part-of-speech (POS) tagging** the words replace the visible umbrellas. The hidden states are grammatical tags. A tag transition tells us which tags tend to follow each other. An emission tells us how often a tag produces a word. For example, “a” is often followed by a noun. Viterbi can combine that local evidence with the rest of the sentence to choose a coherent sequence of tags.

### How many answers should the model return?
POS tagging needs one answer for **each word**. That's **sequence labelling**. In contrast, for a recording of someone saying one digit, we want **one answer for the entire recording**. That's **sequence classification**. One approach is to train an HMM for each digit. Use forward to score the recording under each model. Multiply each likelihood by the digit's prior probability and choose the highest score, just as in Bayesian classification.

### What if we want to use many overlapping hints?
An HMM models how tags and words arise together, P(words, tags). It may be awkward to specify how a tag generates a word, a capital letter and a suffix when the suffix is already part of the word.

A **conditional random field (CRF)** starts with the whole observed sentence and directly models P(tags given words). A linear-chain CRF assigns scores to features such as “previous word is a” and to adjacent tag choices. Add those scores along a candidate path, raise e (about 2.718) to that total so even negative scores produce positive weights and divide by the sum of the weights of all possible tag paths. The result is a conditional probability. The model can use clues from anywhere in the input without modelling how the words themselves were generated.

Both methods can use Viterbi-style decoding for the best path. Their difference is what they model. An HMM can generate observations and states. A CRF focuses on the labels given the observations.

In a sentence, swapping two words might change everything. In a shopping basket, putting milk in before bread makes no difference to which items were bought together. That lets us take a simpler view of the records in Unit 6.`]
      ],
      recap: ["π gives the starting probabilities, A the changes between states and B the clues each state can produce.", "Sum for likelihood. Max and backtrack for the path.", "Forward × backward, then normalise for one state.", "One label per sequence is classification. POS assigns one per word."],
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
      why: "The canteen wants to suggest an extra item at checkout. Three out of four bread buyers pick milk. Would recommending milk actually tell us anything useful?",
      lessons: [
        ["Support, confidence and lift · three ways to read a receipt", `Imagine that nobody has labelled any basket “good” or “bad”. We only know which items people chose together. This is one of the unsupervised problems from Unit 1. We can learn a pattern without knowing why it happened.

A **transaction** is one shopping basket. Treat its contents as a set. Buying two cartons still counts as one basket containing milk. Write B for bread, M for milk and E for eggs.

| Basket | Items |
| 1 | B M |
| 2 | B M E |
| 3 | B E |
| 4 | B M |
| 5 | E |

Suppose we write **B → M**. Read it as “among baskets with bread, look for milk too”. This is an **association rule**. The left side is the condition (**antecedent**), the right side is what we suggest (**consequent**). They don't share items. The arrow says nothing about which came first or whether bread caused someone to buy milk.

### Start with baskets 1, 2 and 4
Those three contain both items. Keep that count of three while we change the question.

**How often could this pairing matter across the whole shop?** Three of five baskets contain both. This rule's **support** is 3/5 = 60%. A perfect pairing seen only once might affect very few customers.

**A customer has already picked up bread. How often is milk in that basket?** Only baskets 1, 2, 3 and 4 qualify. Three include milk. This rule's **confidence** is 3/4 = 75%. It's the conditional probability from Unit 3.

**Is that more often than usual?** Milk appears in 3 of all 5 baskets, or 60%. Compare the conditional rate with this ordinary rate. This ratio is **lift**.

= Lift of B → M = confidence of B → M ÷ support of M
= 0.75 ÷ 0.60 = 1.25

Bread baskets contain milk at 1.25 times the ordinary rate. That is 25% higher in relative terms, or 15 percentage points higher. Lift equal to 1 means the condition adds no information in these counts. Below 1 the item is less common given the condition.

Reverse the rule. All three milk baskets contain bread. Confidence of M → B jumps to 3/3 = 100%, yet support stays 3/5. Bread's normal rate is 4/5, so lift is 1 ÷ 0.8 = 1.25 again.

> Would you recommend an item with 80% confidence if its ordinary purchase rate was 90%? The condition actually lowers its chance. That's what checking lift protects you from.`],
        ["Apriori · which possibilities can we rule out early?", `An **itemset** is a group of items such as BM. Call one **frequent** if it reaches our chosen minimum support. In five baskets we could count everything by hand. A shop with thousands of products can't afford to check every possible combination. Think about milk and eggs. Only basket 2 contains both. Could adding bread make this combination appear in **more** baskets?

No. Any basket containing all three must already contain milk and eggs. Adding a requirement can only keep or reduce the count. This is the **Apriori property**. Every subset of a frequent itemset must itself be frequent. We can therefore drop an entire family of combinations after one failed count.

### Work the same five baskets
Set the support threshold to 40% of 5, so a set needs at least **two** baskets. We will also require 70% confidence before recommending a rule.

1. **Count singles.** B appears 4 times, M 3 and E 3. All pass. The list of frequent sets of size one is called L1.
2. **Make candidate pairs.** Joining the survivors gives BM, BE and ME. This untested list is C2. Scan the baskets and find counts 3, 2 and 1. Only BM and BE form the frequent list L2.
3. **Try a triple.** Joining BM and BE suggests BME. One of its pairs is ME, which already failed. Cross out the triple before scanning. This early rejection is **pruning**. No candidates remain.
4. **Turn frequent sets into rules.** Try each direction of each surviving pair and check confidence.

| Rule | Both ÷ left side | Keep at 70%? |
| B → M | 3/4 = 75% | Yes |
| M → B | 3/3 = 100% | Yes |
| B → E | 2/4 = 50% | No |
| E → B | 2/3 ≈ 66.7% | No |

The bread-and-eggs pair was **frequent** but neither rule was **confident enough**. The support test decides which sets to examine. The confidence test then decides which directions to keep. For a frequent triple ABC, try every split with something on both sides, including AB → C and A → BC.

Apriori has saved us a count. But if the shop has many frequent pairs we might still have to generate millions of candidate triples and scan the database again. What if we could store the repeated parts of baskets just once?`],
        ["FP-growth · share the work between similar baskets", `Look again at BM, BME, BE, BM and E. Four begin with B. Of those four, three continue to M. Of those three, one continues to E. You just described the top branch of a **frequent-pattern tree**.

**Frequent Pattern Growth (FP-growth)** first counts single items and removes those below minimum support. Then it puts every remaining basket in the same order, most frequent item first. With our counts, choose B first, then M before E to break their tie consistently. We are free to reorder because the shopping sequence doesn't matter here.

On the second scan, put the first basket on a path from the root, B then M. The next basket BME follows the same path. Increase B and M to 2 and add E beneath M. The third basket BE shares only the B, so it branches there. After all five baskets the result is

\`\`\`
root
 ├─ B (4)
 │   ├─ M (3)
 │   │   └─ E (1)
 │   └─ E (1)
 └─ E (1)
\`\`\`

The numbers count **baskets passing through a node**. B(4) includes the three that continue to M. Don't add parent and child counts. A header table links all nodes carrying the same item, so we can find every E without searching the whole tree.

### Read the tree backwards
Pick eggs as the ending item, or **suffix**. Follow each E back to the root. What came before it in the sorted path? There is BM once, B once and an empty beginning once. These counted beginnings, or **prefixes**, give the conditional pattern base for E. The empty prefix supplies no partners.

Among egg baskets, B appears twice and M once. Keep the minimum count of two. Only B survives in the smaller **conditional tree**. Append E to get BE with count 2. Do the same for M and find B three times, giving BM. In a larger tree, repeat this process inside each conditional tree until it has no more frequent extensions.

We recovered exactly the pairs Apriori found, without making the full candidate list. Apriori is simple to trace but can rescan for each size of set. FP-growth usually reads the original data twice. It saves space when many baskets share prefixes. If hardly any do, the tree may still be large.

Other ways to scale up follow the same counting logic. Assign different suffixes to different workers, or keep a list of basket IDs for each item. The IDs common to bread and milk are 1, 2 and 4, so their count is three. Even fast methods can return too many patterns if the minimum support is extremely low.

These results describe **items**. The manager's next question is about **customers**. Which people buy in similar ways, even though we never labelled customer types?`]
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
      why: "Bread and milk often share a basket. That still doesn't tell us whether the same customers return every day or buy once a month. Can we find groups of customers without naming the groups in advance?",
      lessons: [
        ["K-means · place the centres, then let them move", `Take five customers. Last month they visited **1, 2, 4, 9 and 10** times. The manager can afford two types of loyalty offers. Which customers might you treat alike?

You probably saw a gap between 4 and 9. A program doesn't see the labels “occasional” and “regular” because nobody supplied them. Discovering groups of similar observations is **clustering**. It is unsupervised. You decide later whether a group deserves a particular name or offer.

**K-means** needs you to choose the number of groups, k. Each group has a representative, its **centroid**, the average of its points. A customer should go to the nearest centre. The puzzle is that calculating a centre requires knowing its customers, while assigning customers requires knowing the centre. That is familiar from EM. Guess, assign and update. Here each customer goes entirely to one group.

### Start with an intentionally awkward guess
Pick 1 and 4 as the initial centres. Customer 2 is one step from 1 and two steps from 4, so goes left. Even 9 and 10 are closer to 4 than to 1. Assign everybody **before** moving either centre.

| Round | Group on the left | Group on the right | Updated centres |
| 1 | 1, 2 | 4, 9, 10 | 3/2 = 1.5 and 23/3 ≈ 7.67 |
| 2 | 1, 2, 4 | 9, 10 | 7/3 ≈ 2.33 and 19/2 = 9.5 |
| 3 | 1, 2, 4 | 9, 10 | Same centres, stop |

Why did customer 4 switch sides? The two frequent customers pulled the right centre up to 7.67. Now 4 is only 2.5 from the left centre but about 3.67 from the right. Nothing about the customer changed. The representatives changed.

### How do we judge the grouping?
For each customer, square the distance to their own centre, then add across all customers. This gives the **within-cluster sum of squares (WCSS)**. For the right group the contribution is (9 − 9.5)² + (10 − 9.5)² = 0.5. Smaller values mean tighter groups.

Assigning to the nearest centre can only keep or reduce this total. Moving a centre to its group's mean also minimises that group's squared error, just as in least squares. The method can settle on a poor **local solution**. Different starts can still give a lower total. Try several starts or use **k-means++**, which favours new starting centres far from existing ones. An empty cluster has no mean, so one remedy is to restart that centre at a poorly represented point.

For two features, such as visits and spending, average each coordinate separately and scale them sensibly first. Otherwise large rupee values can overwhelm visit counts. Outliers can also pull the mean away from most customers.

### What if the manager hadn't said two?
Increasing k usually improves the best achievable WCSS. At one centre per customer it's zero, yet we have learned very little. Plot WCSS against k and look for the **elbow**, where extra centres start helping much less.

A **silhouette score** checks whether a point really fits its group. Let a be its average distance to the other members of its own group. Let b be the smallest average distance to the members of another group. We'd like a small a and a large b.

= Silhouette = (b − a) ÷ max(a, b)
= If a = 2 and b = 5, then (5 − 2) ÷ 5 = 0.6

Near 1 suggests a clear fit, near 0 suggests overlap, and a negative value means another group is closer on average. Use these checks alongside whether the groups serve a useful purpose. A good method must also handle the size, noise and shape of the actual data.

> In KNN the neighbours already have labels and k counts votes. In K-means there are no supplied labels and k counts centres.`],
        ["Hierarchical clustering · what makes two groups close?", `Suppose the manager wants to see both a broad split and smaller groups within each half. Instead of settling on one value of k, build a family of nested groups.

Start with every customer alone. Merge the two closest groups, update the distances and keep merging. That's **agglomerative** clustering. The opposite, **divisive** clustering, starts with everyone together and splits. Draw the merges as a tree called a **dendrogram**. The height of a join shows how far apart the groups were under the chosen measure. A horizontal cut gives you all the groups that existed at that level.

### Comparing groups instead of points
For a new example, suppose A contains customers with 1 and 3 visits, and B contains customers with 7 and 9. There are four cross-group distances. From 1 they are 6 and 8. From 3 they are 4 and 6. Which one should count?

| Linkage | What to use | Value | Tendency |
| Single | Smallest cross-distance | 4 | Follows chains, even noisy bridges |
| Complete | Largest cross-distance | 8 | Compact groups, sensitive to extremes |
| Average | Mean of all cross-distances | 24/4 = 6 | Compromise |

Under single linkage just one close pair can pull two groups together. It can follow a winding chain of points. Complete linkage insists that even the farthest pair be close, so it tends to prefer compact groups. Average linkage uses the experience of every pair.

### Ward asks how much the merge would cost
Recall the squared distances in K-means. Ward's method considers each possible merge and picks the one that would increase total within-group squared error the least. The two old centres were 2 and 8. Each group contributed 1² + 1² = 2, so the old total was 4.

Merge them into one group centred at 5. The new total is 4² + 2² + 2² + 4² = 40. The increase is **40 − 4 = 36**. That's what the formula calculates more quickly for Euclidean data.

= Increase = [size A × size B ÷ (size A + size B)] × squared distance between means
= (2 × 2 ÷ 4) × (8 − 2)² = 36

Compare this increase for all possible pairs and pick the smallest. Ward considers group sizes as well as distance and tends to create compact groups. Standard agglomerative merging cannot undo an early mistake. Recording every pairwise distance can also become expensive.`],
        ["Minimum spanning trees · where is the largest gap?", `Single linkage joins groups if even one pair is close. Picture four customers with 1, 2, 8 and 9 visits. Join nearby customers with a line. The pair 1 and 2 needs a link of length 1. So does 8 and 9. The cheapest way to connect the two pairs costs 6 more.

\`\`\`
[1] ─1─ [2] ─6─ [8] ─1─ [9]
\`\`\`

The numbers in brackets are visit counts. The numbers between dashes are distances. In graph language the customers are **vertices** and the links are **edges** weighted by distance.

A **minimum spanning tree (MST)** connects all the vertices with the smallest possible total edge weight, without forming any loops. A tree on n vertices has n − 1 edges. Our four customers need three.

**Kruskal's algorithm** sorts the possible edges from shortest to longest. Add a link if it connects two parts that are still separate. Skip it if a route already exists between its ends, as that would create a loop. Stop when everything is connected.

Now remove the heaviest link, the one costing 6. You get {1, 2} and {8, 9}. Each cut creates one extra group, so remove k − 1 of the heaviest tree edges for k groups. This is the single-linkage picture seen in reverse, with possible differences in how ties are resolved.

A few noisy points in the middle could replace the gap with several short links. The tree may then keep together two groups that you'd prefer to separate. So the ability to follow irregular shapes comes with the same weakness as single linkage.`],
        ["BIRCH · what should we remember about a million customers?", `So far we could keep every point and compute distances whenever we needed them. What if thousands of new observations arrive each hour? Suppose a small group contains 2, 4 and 6 visits. To calculate its mean later, we only need the count 3 and the sum 12. Can we also recover how spread out it was?

Keep one more number, the sum of the squares, 2² + 4² + 6² = 56. Together these numbers form a **clustering feature (CF)**.

= CF = (count N, linear sum LS, squared sum SS) = (3, 12, 56)
= Centre = LS ÷ N = 4

Check the average squared distance from the centre directly. The distances are 2, 0 and 2. Squaring and averaging gives (4 + 0 + 4) ÷ 3 = 8/3. Now get the same result from the summary alone.

= Squared radius = SS ÷ N − (LS ÷ N)² = 56/3 − 16 = 8/3

If another point 4 arrives, add (1, 4, 16) to the summary to get (4, 16, 72). We can also merge two whole groups by adding their summaries. In several dimensions, LS stores one sum per coordinate and SS can store the sum of squared lengths. Subtract the squared length of the mean in the radius formula.

### How BIRCH uses that shortcut
**Balanced Iterative Reducing and Clustering using Hierarchies (BIRCH)** organises many such summaries in a balanced tree. At the bottom, each leaf contains entries summarising small groups. Higher entries summarise entire branches.

1. For a new point, follow the nearest summary down each level to reach a leaf.
2. Try including the point in the nearest small group. If its resulting radius or diameter stays within the chosen limit, update the summary. Otherwise start a new entry. Split a node when it runs out of space and update the summaries above it.
3. If needed, condense the tree or remove suspected noise. Apply a final clustering method to the leaf summaries, then optionally refine the result against the original points.

This saves memory and allows updates as data arrives. A large threshold can hide structure. A small one can create too many entries. Arrival order matters, and a few numbers may poorly describe a long curved group.

The manager can now send different offers to different groups. But if two customers visit equally often and like completely different things, they may deserve different suggestions. Unit 8 takes that last step from grouping people to predicting one person's tastes.`]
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
      why: "A film service has room for five suggestions. You liked a mystery and a comedy. What evidence could justify putting a documentary you've never seen in one of those five slots?",
      lessons: [
        ["What can we recommend to someone we barely know?", `Asha and Ravi both watched the same mystery and the same comedy. Both gave them high ratings. Ravi also loved a documentary about a missing film reel. Asha has no rating for it. Should the service suggest it?

A missing rating is one of the most important details in this question. Asha may simply never have seen the film. Treating that blank as a zero would tell the learner she hated it. A rating is **explicit feedback**, a judgement the viewer supplied. A click or a long watch is **implicit feedback**. It suggests interest, but someone else might have used the account or left the film playing.

### Two routes to the same suggestion
**Content-based filtering** looks at what Asha liked about films. Describe each one using features such as mystery, comedy and action. Combine the descriptions of her favourites into a profile, perhaps giving her higher ratings more weight. If the documentary is tagged only “history”, it may look unlike her profile. If the description captures its mystery element, it could rank higher.

**Collaborative filtering** looks at patterns across people and films. The documentary might rise to the top even without a single useful tag. If you remember the neighbours in Unit 3 and the shared baskets in Unit 6, you already know two ways to reason about it.

- **User-based.** Find viewers who rated overlapping films similarly to Asha. What did those viewers like that Asha hasn't seen? Ravi provides one piece of evidence. You'd want more than one person and two shared ratings before trusting it too much.
- **Item-based.** Start with Asha's favourite mystery. Which other films did the same audience tend to like? The documentary might share its audience even if it belongs to another genre.

### Where do these methods get stuck?
When a new film arrives, the team can write a description immediately. A collaborative system has almost no audience evidence yet. When a new viewer arrives, neither system knows much about them. This shortage of starting information is the **cold-start problem**. A **hybrid** can ask the viewer for a few favourite genres, use content and some popular films initially, then use interaction patterns as the history grows.

A useful recommendation needs both a way to **generate candidates** and a way to **rank them**. We have candidates. Next we need a number that expresses how closely a film matches a viewer.`],
        ["Cosine similarity · why two big numbers can mislead", `Suppose Asha likes mystery and comedy in the ratio 3 to 4. Write the profile as (3, 4). This ordered list of numbers is a **vector**. Keep the order fixed. The first position always means mystery, the second always means comedy.

Imagine a second profile (6, 8) built from twice as many interactions. It has the same balance of interests. We'd like a similarity score that can recognise the match even though the numbers are bigger. Picture both lists as arrows from zero on a graph. They point the same way. **Cosine similarity** compares directions.

### Calculate the match in two steps
Give film A the description (0, 5) and B the description (5, 0). You should expect A to win narrowly because the viewer leans towards comedy.

1. Multiply matching entries and add them. This is the **dot product**. For A we get 3 × 0 + 4 × 5 = 20. For B we get 3 × 5 + 4 × 0 = 15.
2. Remove the effect of scale by dividing by the lengths of both arrows. Just as in KNN, use the right-triangle calculation. Asha's length is √(3² + 4²) = 5. Each film has length 5 too.

= Cosine for A = 20 ÷ (5 × 5) = 0.8
= Cosine for B = 15 ÷ (5 × 5) = 0.6

Rank A higher. Doubling the viewer profile doubles both the dot product and the profile length. They cancel. That's why the answer stays the same. If a new viewer has an all-zero profile, the length is zero and division is impossible. Use the cold-start strategy instead.

A score of 0.8 is a similarity, not an 80% chance of enjoyment. To find out whether it works we need to check the recommendations against actual behaviour.

### Reuse the evaluation ideas from Unit 3
Train with earlier interactions and hide later ones for evaluation. Suppose six films in the hidden period received high ratings from Asha. The system recommends five, and three of its suggestions are among those six.

**Precision@5** counts hits out of the five suggestions, 3/5 = 60%. **Recall@5** counts hits out of all six relevant films, 3/6 = 50%. If the task is to predict star ratings, use MAE or RMSE instead. Also inspect variety. A list of five nearly identical films may score well but leave the viewer with little real choice.`],
        ["Matrix factorisation · learn the features from ratings", `We chose “mystery” and “comedy” ourselves. What if the real connection between a documentary and a detective story is something the viewer can't put into words? A system can learn useful features from the rating patterns themselves.

| Viewer | Mystery | Comedy | Documentary |
| Asha | 5 | 4 | ? |
| Ravi | 5 | 4 | 4 |
| Mira | 2 | 5 | 1 |

A table like this is a **rating matrix**. Each row is a viewer and each column a film. There might be millions of blanks because most people have watched only a handful of films. Such a table is called **sparse**. **Matrix completion** is the task of estimating its missing entries.

Here's a way to make the problem smaller. Give every viewer a short list of numbers for their preferences and every film a list of matching strengths. These numbers are the **latent factors**. “Latent” means hidden. Unlike the genre tags, the numbers are learned and may have no obvious name.

### From two short lists to one predicted rating
Suppose a fitted model gives Asha (1, 2) and the documentary (2, 1). Multiply corresponding entries and add to get 1 × 2 + 2 × 1 = **4**. The model predicts four stars for the blank cell. These illustrative factors show the calculation. The tiny table cannot uniquely determine them. A different film represented by (1, 1) would score 3.

This is a dot product again. Here we want the size of a predicted rating, so we don't divide by vector lengths as we did for cosine.

= R ≈ U × Vᵀ

R is the original ratings table. U holds a row of preferences for each viewer. V holds a row of features for each film. The superscript T flips V so each viewer row meets a film column. Every meeting performs the little calculation above. With m viewers, n films and d factors, U is m × d and V is n × d. When d is small, these two tables can require far fewer numbers than m × n. Representing the big table through these smaller ones is **matrix factorisation**.

### How can a machine learn both lists at once?
Start with small values. For a rating we actually know, if the guess was 3 and the truth was 5, the squared error is 4. Add the squared errors on **known** entries only. Add a regularisation penalty to discourage extreme factor values that fit a few ratings too closely.

In **alternating least squares (ALS)** freeze the film numbers and fit the viewer numbers to reduce that cost. Now freeze the viewers and fit the films. Repeat until improvement is small. Each half is easier because it has only one set of unknowns. Another method, **stochastic gradient descent**, uses the weight corrections from Unit 2 to adjust both lists in small steps, one observed rating at a time.

With very few ratings many completions could fit the observations. Popular films are also more visible and so have more opportunities to collect ratings. Check later data before trusting the output. For implicit feedback, use confidence weights that reflect how informative an interaction is.`],
        ["What changes when the service goes live?", `The first recommender works with a small fixed table. Then a popular film drops on a Friday evening. A million people start watching, new reviews arrive every second and tastes change. Different trends in ML address different parts of this problem.

### A service that keeps learning
**Online learning** updates the model as individual examples or small batches arrive. Asha finishes a documentary and the next suggestions can adapt immediately. A single accidental click can mislead it, so the update size matters.

**Continual learning** adds a different concern. Can the model learn new preferences while keeping earlier skills? If training on documentaries destroys its ability to recommend comedies, that's **catastrophic forgetting**. Replaying some earlier examples while learning the new ones can help. A model can update online and still forget.

### Where does training happen?
If one machine can't process the ratings fast enough, **distributed learning** divides data or calculations among several machines and combines the results. The gain in speed has to justify the time spent sending and coordinating updates.

If viewing histories should remain on phones, **federated learning** can send a model to devices, train locally and aggregate their updates. This is a form of distributed learning. It reduces the need to centralise raw histories. Updates themselves can still reveal information, so privacy protections still matter.

### What if only a few reviews have labels?
Hide a word in a review and train a model to predict it. The text itself provided the answer. This is **self-supervised learning**. Reusing the resulting language model to identify positive or negative reviews is **transfer learning**. Relevant prior learning can reduce the number of labelled reviews needed. Unrelated prior learning can hurt.

A **transformer** uses a mechanism called attention to give different weights to parts of the input in context. In “great acting, terrible ending”, which words matter depends on whether you're asking about the actors or the plot. The same idea can help a model weigh past films differently when predicting what to watch next.

**Generative AI** learns patterns in data well enough to produce new examples, such as a summary of many reviews. A plausible sentence can still misstate what people said. Check generated summaries against the reviews.

### Build a case-study answer from the whole course
The two latest verified ML papers both used Q10 for recommendations. Start your answer with the decision, “Choose five unseen films the viewer is likely to enjoy.” Explain what ratings and viewing history tell you and where they can mislead. Collect only the history needed with permission. Generate candidates by content or shared tastes, score them with cosine or learned factors, then check precision and recall on later interactions. Explain one failure such as cold start and how you'd handle it.

That's the same test we set the cook in Unit 1. Can we make a useful decision about something we haven't seen yet, and what evidence would convince us that the rule works?`]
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
