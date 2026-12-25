import Image from "next/image";
import Formula from "@/components/research/Formula";
import ResearchPaper from "@/components/research/ResearchPaper";
import styles from "@/components/research/paper.module.css";
import { ctg } from "@/content/research";
import { linkProps } from "@/lib/links";

export const metadata = { title: ctg.title };

const sections = [
  ["abstract", "Abstract"],
  ["introduction", "Introduction"],
  ["data", "Data"],
  ["methodology", "Methodology"],
  ["models", "Models"],
  ["results", "Results"],
  ["conclusion", "Conclusion"],
  ["references", "References"],
  ["appendix", "Appendix"],
] as const;

export default function CtgPaper() {
  return (
    <ResearchPaper
      paper={ctg}
      author="Dao Feng"
      details={<>Neural Computing (INM427) · <time dateTime={ctg.submittedOn}>April 25, 2025</time></>}
      sections={sections}
    >
      <section aria-labelledby="abstract">
        <h2 id="abstract" tabIndex={-1}>{sections[0][1]}</h2>
        <p>Abnormal fetal heart rate patterns are key indicators of fetal health. The ability to classify fetal health states based on cardiotocographic (CTG) data is explored in this research with the use of artificial neural networks and support vector machines applied to target three classes. Adaptive synthetic sampling was used to address severe data imbalance and a two stage hyper-parameter search was applied. Performance of both models had varied strengths for different evaluation metrics, however the ANN was better in terms of sensitivity (0.88) and geometric mean (0.92) which is desired in the medical diagnostics context.</p>
      </section>

      <section aria-labelledby="introduction">
        <h2 id="introduction" tabIndex={-1}>{sections[1][1]}</h2>
        <p>The World Health Organization approximates that 6.3 million perinatal deaths occur every year worldwide with rates varying from 10 to over 30 deaths (per 1000 births) for developed and underdeveloped countries (<a href="#ref-4">Kuzu &amp; Santur, 2023</a>). Hence, as maternal poisoning and fetal deaths pose critical looming risks for both the fetus and the mother (<a href="#ref-4">Kuzu &amp; Santur, 2023</a>), the ability to accurately discern abnormal fetal heart rate (FHR) patterns has significant impacts on perinatal health and neonatal mortalities (<a href="#ref-1">Alfirevic et al., 2017</a>). This paper explores and evaluates the implementation of two supervised machine learning models, namely, the use of Support Vector Machines (SVM) and artificial neural networks (ANN) in application to classify fetal health conditions with cardiotocography data and detected FHR patterns.</p>
        <p>ANNs define a broad range of neural networks that consist of an input layer, an output layer, and at least one hidden layer (<a href="#ref-5">Nandipati &amp; XinYing, 2020</a>). The use of multiple hidden layers can capture complex relationships in the data however it could become computationally expensive as complexity increases. SVM classifiers use kernel functions to construct a maximized separation hyperplane with support vectors between data classes to perform classification (<a href="#ref-5">Nandipati &amp; XinYing, 2020</a>). It is chosen in our case for advantages when handling high dimensional input data, however, extending SVMs beyond binary classification problems requires the use of one-vs-one or one-vs-rest decision functions.</p>
        <p>Based on findings from <a href="#ref-4">Kuzu &amp; Santur (2023)</a>, it can be expected for both models to achieve high performance in terms of classifying fetal health, however we expect the ANN to excel in our case due to its ability to capture complex nonlinear patterns in the data.</p>
      </section>

      <section aria-labelledby="data">
        <h2 id="data" tabIndex={-1}>{sections[2][1]}</h2>
        <p>A cardiotocograph (CTG) records the heart rate of the fetus together with uterine contractions of the mother which can influence changes in FHR. A measured/established FHR baseline is used to monitor periods of transient increases or decreases in fetal heart rate known as acceleration or deceleration (<a href="#ref-1">Alfirevic et al., 2017</a>). The Cardiotocography dataset (CTG) from the UCI Machine Learning Repository contains clinical measurements of fetal health extracted from cardiotocograms (<a href="#ref-2">Campos &amp; Bernardes, 2000</a>). The dataset has 2126 instances over 21 features with a target variable Y (fetal health) of three classes (normal: 0, suspected: 1, pathological: 2). While the dataset was well maintained with no missing values, extensive data wrangling and normalization were required. Feature re-scaling and normalization were undertaken with special considerations for the underlying medical context of each feature and differences in measurement scales. Z-score transformation was used for normalizing specific features from extracted cardiotocogram measurements of fetal heart rate (FHR), however, a min-max scaler was applied to other features such as clinical baselines where it did not make sense for these variables to have negative values. Furthermore, percentage measures (out of 100) were also re-scaled as decimals. Finally, the target variable was encoded to 0, 1, and 2 respectively (N, S, P).</p>
        <p>This dataset has imbalanced target classes, with the normal class (N) as the majority with approximately 77%, and minority classes susceptible (S) and pathological (P) with 13.87% and 8.28%, respectively. Imbalanced data is a common pitfall of the medical risk evaluation domain (<a href="#ref-7">Zieba et al., 2014</a>) and addressing it properly in our case is vital to the integrity of our model. With this in mind, we apply stratified sampling techniques for data partitioning and incorporate adaptive synthetic sampling (AdaSyn) for modeling purposes in our methodology to remedy this issue.</p>
        <div className={styles.scroll}>
          <table id="table-1">
            <caption>Table 1. Clinical Features</caption>
            <thead>
              <tr><th scope="col">Feature</th><th scope="col">Description</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row" className="whitespace-nowrap">NSP</th><td className="text-left">Fetal State Class</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">LB</th><td className="text-left">Baseline FHR (bpm)</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">AC</th><td className="text-left">FHR Accelerations (/s)</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">FM</th><td className="text-left">Fetal Movements (/s)</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">UC</th><td className="text-left">Uterine Contractions (/s)</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">DL</th><td className="text-left">Light Decelerations (/s)</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">DS</th><td className="text-left">Severe Decelerations (/s)</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">DP</th><td className="text-left">Prolonged Decelerations (/s)</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">Nmax</th><td className="text-left">Number of FHR histogram peaks</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">Nzeros</th><td className="text-left">Number of FHR histogram zeros</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">Var</th><td className="text-left">Variance of FHR histogram</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">ASTV</th><td className="text-left">Abnormal Variability (% time)</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">MSTV</th><td className="text-left">Mean Short Term Variability (% time)</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">ALTV</th><td className="text-left">Abnormal Long Term Variability (% time)</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">MLTV</th><td className="text-left">Mean Long Term Variability (% time)</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">Width</th><td className="text-left">Width of FHR histogram</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">Min</th><td className="text-left">Minimum of FHR histogram</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">Max</th><td className="text-left">Maximum of FHR histogram</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">Tendency</th><td className="text-left">FHR histogram Symmetry</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">Mean</th><td className="text-left">Mean of FHR histogram</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">Mode</th><td className="text-left">Mode of FHR histogram</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">Median</th><td className="text-left">Median of FHR histogram</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="methodology">
        <h2 id="methodology" tabIndex={-1}>{sections[3][1]}</h2>
        <p>The CTG dataset was partitioned into training and test sets with an 80/20 ratio split using stratified sampling to retain the proportions of imbalanced classes within the final test set in order to preserve the underlying distribution of classes in the real world. The training set was then balanced using AdaSyn to generate synthetic samples for the two minority classes where synthetic samples are generated to match the number of instances of the majority class. Given the highly imbalanced nature of the CTG data, the AdaSyn algorithm was chosen over other popular sampling techniques like SMOTE due to the key difference that it uses a density distribution based criterion that adjusts to the underlying data distribution and can focus on difficult-to-learn examples by autonomously shifting classifier decision boundaries where there is high class overlap (<a href="#ref-3">Haibo He et al., 2008</a>). The class-balanced training set was extended to contain 3949 instances under the AdaSyn algorithm which is then used for model tuning and validation.</p>
        <p>Pre-modeling feature selection was retrospectively incorporated into the methodology to improve the intermediate modeling results. Initial data analysis revealed that some features presented multicollinearity issues. Specifically, centric measures of the cardiotocograph histogram such as mean, median, and mode were highly correlated and redundant. <a href="#ref-5">Nandipati and XinYing (2020)</a> demonstrated in their research that feature selection approaches lead to improved accuracy and performance for machine learning based classifiers using the same CTG dataset. Therefore, we used recursive feature elimination to iteratively backward eliminate features based on the Variance Inflation Factor using a threshold of 10. This reduced the number of features from the original 21 to a subset of 16 features.</p>
        <p>K-Fold cross validation was used for hyper-parameter tuning, model training, and validation. With considerations to the number of folds (<Formula tex="k" />), the size of each fold, as well as the training size of <Formula tex="k - 1" /> folds, <Formula tex="K = 6" /> was chosen to strike a good balance between the bias and variance trade-off with respect to the size of our synthetically balanced dataset.</p>
        <p>Hyperparameter tuning was employed using cross-validated grid search following a two-stage procedure — architectural hyperparameter tuning and optimization hyperparameter tuning. The architectural hyperparameter tuning was first conducted on each of the models to determine the most optimal model structure (e.g., choice of decision kernels for SVM, number of hidden layers for ANN, etc.) followed by a secondary gridsearch was applied after to tune for optimization hyperparameters such as momentum, weight decay, and batch optimization. The best performing models selected from hyperparameter tuning were then re-trained on the entirety of the balanced training set to obtain final model parameters and weights before being evaluated on the test set.</p>
        <p>The final tuned models were evaluated on multiple performance metrics. With the presence of data imbalance, the accuracy metric is not enough to assess the validity of the model (<a href="#ref-6">Vani, 2019</a>). Therefore, we incorporate multiple evaluation metrics including the use of the geometric mean on top of precision, recall, specificity and F1 score. The advantage of the G-Mean metric is that it accounts for both the true positive rate with sensitivity and the true negative rate with specificity (<a href="#ref-6">Vani, 2019</a>). Furthermore, we evaluate our algorithms’ performance on class-wise case, macro average, and weighted (by support) average for each metric.</p>
      </section>

      <section aria-labelledby="models">
        <h2 id="models" tabIndex={-1}>{sections[4][1]}</h2>
        <p>Base models were constructed and trained on the imbalanced training data to gauge the degree of impact of the imbalance issue on each model. The SVM was constructed with the default linear kernel and one-verse-rest decision function, while the ANN implemented a standard Multilayer Perceptron (MLP) structure with one hidden layer and 16 hidden neurons (to match the input dimensions) and softmax activation function with a cross entropy loss as the criterion.</p>
        <div className={styles.scroll}>
          <table id="table-2">
            <caption>Table 2. Grid Search Results</caption>
            <thead>
              <tr><th scope="col">Model</th><th scope="col">Stage</th><th scope="col">Parameter</th><th scope="col">Values</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row" className="whitespace-nowrap">ANN</th><td className="text-left">I</td><td className="text-left">hidden layers</td><td className="text-left"><strong>1</strong>, 2, 3</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">ANN</th><td className="text-left">I</td><td className="text-left">hidden dim</td><td className="text-left">4, 6, 8, <strong>10</strong>, 12, 14, 16</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">ANN</th><td className="text-left">II</td><td className="text-left">learning rate</td><td className="text-left">0.1, <strong>0.01</strong>, 0.001</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">ANN</th><td className="text-left">II</td><td className="text-left">dropout</td><td className="text-left">0, <strong>0.2</strong>, 0.4, 0.5, 0.8</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">ANN</th><td className="text-left">II</td><td className="text-left">optimizer</td><td className="text-left"><strong>SGD</strong>, Adam, Rprop</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">ANN</th><td className="text-left">II</td><td className="text-left">weight decay</td><td className="text-left"><strong>0</strong>, 1e-2, 1e-3, 1e-4</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">ANN</th><td className="text-left">II</td><td className="text-left">momentum</td><td className="text-left">0, 0.25, 0.50, 0.75, 0.85, <strong>0.95</strong></td></tr>
              <tr><th scope="row" className="whitespace-nowrap">ANN</th><td className="text-left">II</td><td className="text-left">batch size</td><td className="text-left">32, 64, 96, <strong>128</strong></td></tr>
              <tr><th scope="row" className="whitespace-nowrap">SVM</th><td className="text-left">I</td><td className="text-left">kernel</td><td className="text-left">linear, <strong>radial</strong>, poly, sigmoid</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">SVM</th><td className="text-left">I</td><td className="text-left">gamma</td><td className="text-left"><strong>scale</strong>, auto, 0.1, 0.01, 0.001</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">SVM</th><td className="text-left">I</td><td className="text-left">degree</td><td className="text-left">2, 3, 4, 5</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">SVM</th><td className="text-left">II</td><td className="text-left">tolerance</td><td className="text-left">1e-2, <strong>1e-3</strong>, 1e-4</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">SVM</th><td className="text-left">II</td><td className="text-left">C</td><td className="text-left">0.01, 0.1, 1, 10, <strong>100</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>ANN Model</strong> – Architectural hyper-parameter tuning iterated through different model structures by sequentially adding up to 3 hidden layers with various hidden dimensions. The optimal architecture determined via gridsearch was a single hidden layer with 10 hidden neurons. Building upon this model, the second stage gridsearch identified an optimal learning rate of 0.01 and a dropout of 20% in the hidden layer. Stochastic gradient descent was used with momentum of 0.95, a weight decay of 0, and a batch size of 128. The final model also implemented the use of early stopping and a learning rate scheduler to adjust the learning rate when the validation loss metric was no longer improving.</p>
        <p><strong>SVM Model</strong> – Following the same methodology as the ANN model, the best SVM model structure was identified to have a radial basis function with the default ‘scaled’ gamma parameter. Furthermore, a regularization term of <Formula tex="C = 100" /> and a tolerance of 0.001 was selected through the grid search. Detailed grid search parameters and results are provided in <a href="#table-2">table 2</a>.</p>
      </section>

      <section aria-labelledby="results">
        <h2 id="results" tabIndex={-1}>{sections[5][1]}</h2>
        <p>Evaluation results of the base models (<a href="#table-a4">Appendix A4</a>) trained on the imbalanced data revealed that the SVM was more resilient to the data imbalance, while the ANN only predicted the majority class. Intermediate modeling results (<a href="#table-a5">Appendix A5</a>) showed that hyperparameter optimization after stage II significantly improved both models.</p>
        <p>In the final models, while the SVM model had a higher overall accuracy (92%) compared to the ANN model at 88%, class-wise results reveal that both models are significantly weaker in predicting the suspected class (S) compared to the other classes. This can be attributed to the underlying characteristics of the S class — they exhibit enough variability from the normal class, yet not to the extent of the pathological class (P) making it more difficult for the model to distinguish. Furthermore, from a class-wise perspective, we see from <a href="#table-3">table 3</a> that the susceptible class (S) is the weakest in terms of evaluation metrics for both models. This is likely due to the inherent characteristics of the susceptible class which exhibits variability from normal FHR but not fully pathological.</p>
        <div className={styles.scroll}>
          <table id="table-3">
            <caption>Table 3. Model Results</caption>
            <thead>
              <tr><th /><th scope="colgroup" colSpan={5} className="text-center">ANN</th><th scope="colgroup" colSpan={5} className="text-center">SVM</th><th /></tr>
              <tr><th scope="col">Class</th><th scope="col">Precision</th><th scope="col">Recall</th><th scope="col">Specificity</th><th scope="col">F1 Score</th><th scope="col">G Mean</th><th scope="col">Precision</th><th scope="col">Recall</th><th scope="col">Specificity</th><th scope="col">F1 Score</th><th scope="col">G Mean</th><th scope="col">Support</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row" className="whitespace-nowrap">N</th><td>0.99</td><td>0.89</td><td>0.96</td><td>0.94</td><td>0.92</td><td>0.96</td><td>0.96</td><td>0.84</td><td>0.96</td><td>0.90</td><td>322</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">S</th><td>0.59</td><td>0.85</td><td>0.90</td><td>0.69</td><td>0.88</td><td>0.72</td><td>0.69</td><td>0.96</td><td>0.71</td><td>0.82</td><td>59</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">P</th><td>0.76</td><td>0.89</td><td>0.97</td><td>0.82</td><td>0.93</td><td>0.86</td><td>0.86</td><td>0.99</td><td>0.86</td><td>0.92</td><td>35</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">M AVG</th><td>0.78</td><td>0.87</td><td>0.82</td><td>0.82</td><td>0.91</td><td>0.84</td><td>0.84</td><td>0.93</td><td>0.84</td><td>0.88</td><td>/426</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">W AVG</th><td>0.91</td><td>0.88</td><td>0.95</td><td>0.89</td><td>0.92</td><td>0.91</td><td>0.92</td><td>0.87</td><td>0.91</td><td>0.89</td><td>/426</td></tr>
            </tbody>
          </table>
        </div>
        <p>It is evident from <a href="#table-3">table 3</a> that SVM performed better in terms of F1 scores both on a macro and weighted scale across three classes indicating a better precision and recall trade-offs, while ANN is superior in terms of geometric mean which means it is better balanced in terms of sensitivity and specificity leading to less bias towards a specific class.</p>
        <p>From the ROC/AUC graph that displays one-vs-rest class-wise AUC for both models, we can see that both ANN and SVM excel in identifying the majority class (N) with 0.9742 and 0.9683 AUC respectively. This is also true for the P class where the same AUC (0.9782) was achieved between the two models, however, the ANN model is significantly better in capturing the S class (0.9366 vs 0.8627). Overall, the ANN model has both higher macro and micro AUC due to the SVM having low class-wise AUC for class S.</p>
        <figure id="fig-1">
          <a href="/images/research/ctg/roc.png" className="block">
            <Image src="/images/research/ctg/roc.png" width={3000} height={1800} alt="One-vs-rest ROC curves for ANN and SVM across the normal, suspected and pathological classes" sizes="(min-width: 528px) 480px, calc(100vw - 48px)" className="bg-white" />
          </a>
          <figcaption>Figure 1: Class-Wise Receiver Operator Characteristics</figcaption>
        </figure>
        <figure id="fig-2">
          <div className={styles.pair}>
          <a href="/images/research/ctg/ann.png" className="block">
            <Image src="/images/research/ctg/ann.png" width={1500} height={1200} alt="ANN confusion matrix with 296 normal, 46 suspected and 29 pathological records correctly classified" sizes="(min-width: 640px) 316px, calc(100vw - 48px)" className="bg-white" />
          </a>
          <a href="/images/research/ctg/svm.png" className="block">
            <Image src="/images/research/ctg/svm.png" width={1500} height={1200} alt="SVM confusion matrix with 319 normal, 41 suspected and 30 pathological records correctly classified" sizes="(min-width: 640px) 316px, calc(100vw - 48px)" className="bg-white" />
          </a>
          </div>
          <figcaption>Figure 2: Confusion Matrices</figcaption>
        </figure>
        <p>With the context of medical decisions in mind, false positives in classifying a healthy fetus state (N) as unhealthy (S or P) poses a much less serious medical risk for the fetus compared to misclassifying an unhealthy fetal state as healthy (false negative), which can lead to risks of serious medical complications in missing abnormal FHR patterns. Sensitivity (recall) for the unhealthy classes (S and P) should be prioritized as higher sensitivity directly indicates lower false negative rates. The ANN model excels in class-wise recall measures for both class S (0.85) and class P (0.89) compared to the SVM model (0.69 and 0.86 respectively). Secondly, the ANN model is also superior in terms of class-wise geometric mean, and is dependent on sensitivity.</p>
      </section>

      <section aria-labelledby="conclusion">
        <h2 id="conclusion" tabIndex={-1}>{sections[6][1]}</h2>
        <p>Our research finds that while Support Vector Machines obtained a higher overall F1 measure compared to the artificial neural network, the ANN is preferred as it has a lower false negative rate when classifying minority classes and a less class-wise bias by achieving a higher geometric mean.</p>
        <p>While both models excel in predicting the majority class, the tolerance towards misclassifying the minority class remains high in the medical domain, therefore, both models should be further explored to produce more acceptable results for medical practices without overfitting.</p>
        <p>The data imbalance issue is a limiting factor in our research as synthetic oversampling is only as good as the available data’s underlying distribution. Therefore, if the distribution of minority samples within the dataset is not representative of the overall population (unhealthy fetal states), the generalization of the models to other fetal datasets can be inaccurate.</p>
        <p>Future work includes employing the use of ensemble methods (<a href="#ref-4">Kuzu &amp; Santur, 2023</a>) for SVM classifiers and adding more extending the ANN to deep learning approaches as seen in research from <a href="#ref-6">Vani (2019)</a>. Furthermore, to address the data imbalance beyond the data level and apply balanced learning techniques at the algorithm level during the training process (<a href="#ref-7">Zieba et al., 2014</a>) may help further improve the results of both ANN and SVM models.</p>
      </section>

      <section aria-labelledby="references">
        <h2 id="references" tabIndex={-1}>{sections[7][1]}</h2>
        <ol className={styles.references}>
          <li id="ref-1">Alfirevic, Z., Gyte, G. M., Cuthbert, A., and Devane, D. (2017). Continuous cardiotocography (CTG) as a form of electronic fetal monitoring (EFM) for fetal assessment during labour. Cochrane Database of Systematic Reviews, 2019(5).</li>
          <li id="ref-2">Campos, D. and Bernardes, J. (2000). Cardiotocography. UCI Machine Learning Repository. Dataset. <a {...linkProps("https://doi.org/10.24432/C51S4N")}>https://doi.org/10.24432/C51S4N</a>.</li>
          <li id="ref-3">Haibo He, Yang Bai, Garcia, E. A., and Shutao Li (2008). ADASYN: Adaptive synthetic sampling approach for imbalanced learning. In 2008 IEEE International Joint Conference on Neural Networks (IEEE World Congress on Computational Intelligence), pages 1322–1328, Hong Kong, China. IEEE.</li>
          <li id="ref-4">Kuzu, A. and Santur, Y. (2023). Early Diagnosis and Classification of Fetal Health Status from a Fetal Cardiotocography Dataset Using Ensemble Learning. Diagnostics, 13(15):2471.</li>
          <li id="ref-5">Nandipati, S. C. R. and XinYing, C. (2020). Classification and Feature Selection Approaches for Cardiotocography by Machine Learning Techniques. Journal of Telecommunication, Electronic and Computer Engineering (JTEC), 12(1):7–14.</li>
          <li id="ref-6">Vani, R. (2019). Weighted Deep Neural Network Based Clinical Decision Support System for the Determination of Fetal Health. International Journal of Recent Technology and Engineering (IJRTE), 8(4):8564–8569.</li>
          <li id="ref-7">Zieba, M., Tomczak, J. M., Lubicz, M., and Swiatek, J. (2014). Boosted svm for extracting rules from imbalanced data in application to prediction of the post-operative life expectancy in the lung cancer patients. Applied Soft Computing, 14:99–108.</li>
        </ol>
      </section>

      <section aria-labelledby="appendix">
        <h2 id="appendix" tabIndex={-1}>{sections[8][1]}</h2>
        <figure id="fig-a1">
          <a href="/images/research/ctg/correlation.png" className="block">
            <Image src="/images/research/ctg/correlation.png" width={859} height={709} alt="Pairwise Pearson correlations among cardiotocographic features and fetal state" sizes="(min-width: 528px) 480px, calc(100vw - 48px)" className="bg-white" />
          </a>
          <figcaption>Figure A1: Pearson Correlation Matrix</figcaption>
        </figure>
        <figure id="fig-a2">
          <a href="/images/research/ctg/classes.png" className="block">
            <Image src="/images/research/ctg/classes.png" width={400} height={331} alt="Normal 77.85%, suspected 13.88%, pathological 8.28%" sizes="(min-width: 528px) 480px, calc(100vw - 48px)" className="bg-white" />
          </a>
          <figcaption>Figure A2: Class Imbalance Proportions</figcaption>
        </figure>
        <figure id="fig-a3">
          <a href="/images/research/ctg/loss.png" className="block">
            <Image src="/images/research/ctg/loss.png" width={1200} height={500} alt="Training and validation loss decrease across 50 epochs for the final neural network" sizes="(min-width: 528px) 480px, calc(100vw - 48px)" className="bg-white" />
          </a>
          <figcaption>Figure A3: ANN Training and Validation Loss</figcaption>
        </figure>
        <div className={styles.scroll}>
          <table id="table-a4">
            <caption>Table A4. Intermediate Model Results</caption>
            <thead>
              <tr><th /><th scope="colgroup" colSpan={3} className="text-center">ANN</th><th scope="colgroup" colSpan={3} className="text-center">SVM</th><th /></tr>
              <tr><th scope="col">Class</th><th scope="col">Precision</th><th scope="col">Recall</th><th scope="col">F1 Score</th><th scope="col">Precision</th><th scope="col">Recall</th><th scope="col">F1 Score</th><th scope="col">Support</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row" className="whitespace-nowrap">N</th><td>0.78</td><td>1.00</td><td>0.88</td><td>0.93</td><td>0.95</td><td>0.94</td><td>322</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">S</th><td>0.00</td><td>0.00</td><td>0.00</td><td>0.65</td><td>0.61</td><td>0.63</td><td>59</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">P</th><td>0.00</td><td>0.00</td><td>0.00</td><td>0.79</td><td>0.66</td><td>0.72</td><td>35</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">ACC</th><td>—</td><td>—</td><td>0.78</td><td>—</td><td>—</td><td>0.88</td><td>/426</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">M AVG</th><td>0.78</td><td>0.87</td><td>0.82</td><td>0.84</td><td>0.84</td><td>0.84</td><td>/426</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">W AVG</th><td>0.91</td><td>0.88</td><td>0.89</td><td>0.91</td><td>0.92</td><td>0.91</td><td>/426</td></tr>
            </tbody>
          </table>
        </div>
        <div className={styles.scroll}>
          <table id="table-a5">
            <caption>Table A5. Intermediate ANN Results w/o Hyperparameter Optimization</caption>
            <thead>
              <tr><th scope="col">Class</th><th scope="col">Precision</th><th scope="col">Recall</th><th scope="col">Specificity</th><th scope="col">F1 Score</th><th scope="col">G Mean</th><th scope="col">IBA Index</th><th scope="col">Support</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row" className="whitespace-nowrap">N</th><td>0.91</td><td>0.33</td><td>0.88</td><td>0.49</td><td>0.54</td><td>0.28</td><td>322</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">S</th><td>0.00</td><td>0.00</td><td>1.00</td><td>0.00</td><td>0.00</td><td>0.00</td><td>59</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">P</th><td>0.11</td><td>0.97</td><td>0.31</td><td>0.20</td><td>0.55</td><td>0.32</td><td>35</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">W AVG</th><td>0.72</td><td>0.34</td><td>0.85</td><td>0.39</td><td>0.47</td><td>0.24</td><td>/426</td></tr>
            </tbody>
          </table>
        </div>
        <div className={styles.scroll}>
          <table id="table-a6">
            <caption>Table A6. Intermediate SVM Results</caption>
            <thead>
              <tr><th scope="col">Class</th><th scope="col">Precision</th><th scope="col">Recall</th><th scope="col">Specificity</th><th scope="col">F1 Score</th><th scope="col">G Mean</th><th scope="col">IBA Index</th><th scope="col">Support</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row" className="whitespace-nowrap">N</th><td>0.96</td><td>0.91</td><td>0.88</td><td>0.94</td><td>0.90</td><td>0.81</td><td>322</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">S</th><td>0.59</td><td>0.75</td><td>0.92</td><td>0.66</td><td>0.83</td><td>0.67</td><td>59</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">P</th><td>0.81</td><td>0.86</td><td>0.98</td><td>0.83</td><td>0.92</td><td>0.83</td><td>35</td></tr>
              <tr><th scope="row" className="whitespace-nowrap">W AVG</th><td>0.90</td><td>0.88</td><td>0.90</td><td>0.89</td><td>0.89</td><td>0.79</td><td>/426</td></tr>
            </tbody>
          </table>
        </div>
        <p><a href="#table-a4">Tbl. A4</a> presents the baseline results for both the ANN and SVM models. We see that the SVM initially outperforms the ANN as it is more resilient to class imbalance. The ANN model, in contrast, failed to classify minority classes and favoured heavily in predicting the majority class. As seen in <a href="#table-a5">tbl. A5</a>, the ANN model shows low performance prior to optimization hypertuning as it did not classify the S class. Intermediate results of the SVM model showed significant improvement in class P performance compared to the base model (<a href="#table-a6">tbl. A6</a>).</p>
      </section>
    </ResearchPaper>
  );
}
