import Image from "next/image";
import { SectionLink } from "@/components/research/Minimap";
import ResearchPaper from "@/components/research/ResearchPaper";
import styles from "@/components/research/paper.module.css";
import { mnli } from "@/content/research";

export const metadata = { title: mnli.title };

const sections = [
  ["sec-1", "1. Problem Statement & Motivation"],
  ["sec-2", "2. Research Hypothesis"],
  ["sec-3", "3. Related Work & Background"],
  ["sec-3-1", "3.1 Accomplishments"],
  ["sec-4", "4. Approach & Methodology"],
  ["sec-5", "5. Dataset"],
  ["sec-5-1", "5.1 Data Pre-Processing"],
  ["sec-6", "6. Results & Analysis"],
  ["sec-7", "7. Lessons Learned & Conclusions"],
  ["references", "References"],
] as const;

export default function MnliPaper() {
  return (
    <ResearchPaper paper={mnli} author="Dao Feng" department="Department of Computer Science" sections={sections}>
      <section aria-labelledby="sec-1">
        <h2 id="sec-1" tabIndex={-1}>{sections[0][1]}</h2>
        <p>Natural Language Inference (NLI) is a subfield of Natural Language Processing focussing on the recognition of textual entailment between a premise and a hypothesis (<a href="#ref-romanov">Romanov & Shivade, 2018</a>). This process can be framed as either a two class or three class problem. Such that given premise and hypothesis, if the hypothesis contradicts the premise, the sentence pairs are classified as contradiction, and conversely if they are in agreeance, they are classified as entailment (of hypothesis within the premise). This can then be extended to a three class problem by introducing a neutral class where the hypothesis is neither contradicted nor entailed by the premise.</p>
        <p>In the medical domain, NLI has significant impact on medical research with applications in relationship extraction and text comprehension for biomedical texts (<a href="#ref-seerat">Seerat et al., 2024</a>).</p>
        <p>From electronic health records to clinical trial reports, there are many areas within the field of medicine that can benefit from precise and accurate NLI. While general NLI is well researched, domain specific NLI that require extensive knowledge remain a difficult task as it requires external context knowledge and expertise (<a href="#ref-chowdhury">Chowdhury et al., 2020</a>). Natural Language Inference within the medical domain also presents challenges as data scarcity is high and distinctive language used by clinicians (especially expert annotation data) require beyond surface level text understanding (<a href="#ref-chowdhury">Chowdhury et al., 2020</a>). This issue is exemplified when compared to general domain or multi-domain datasets for NLI such as SNLI or Multi-NLI.</p>
        <p>The motivation behind this study is to evaluate and improve performance of NLI models within the domain of medical text datasets for identifying textual entailment. This includes the use of classical machine learning models such as Support Vector Machines (SVMs) and Multinomial Logistic Regression (MLR) combined with NLP methods including word embeddings, as well as transformer-based models with Bi-directional Encoder Representations from Transformers (BERT) and Distillation BERT with pre-trained domain specific tokenizers.</p>
      </section>
      <section aria-labelledby="sec-2">
        <h2 id="sec-2" tabIndex={-1}>{sections[1][1]}</h2>
        <p>Transformer-based models are likely to outperform traditional ML models with NLP methods given the specific context of this study and the ability utilize include pre-trained tokenizers for contextual embeddings in the medical domain.</p>
        <p>Moreover, the bidirectional embedding nature of BERT-base models are able to capture contextual information between neighbouring tokens which can be effective in the NLI task due to the nuances within the semantic relationships of premise and hypothesis text. Furthermore, TF-IDF may not be as effective as BoW given the size of our premise text data (average length of 20 tokens).</p>
      </section>
      <section aria-labelledby="sec-3">
        <h2 id="sec-3" tabIndex={-1}>{sections[2][1]}</h2>
        <p>The use of transfer learning for transformer based models are a common practice within NLI modeling within the biomedical domain. Namely, <a href="#ref-seerat">Seerat et al. (2024)</a> explored and utilized seven pre-trained transformer models including bioBERT and DeBERTa variants for clinical trial records data (NLI4CT) with a classification that focused on a two class problem (entailment vs. contradiction) without the neutral class. While their highest achieving model in terms of faithfulness achieved 95%, it was low in F1-measure at around approximately 0.11. Conversely, their highest achieving F1-measure (0.61) model was low in faithfulness at approximately 11%. Using the same dataset (NLI4CT), <a href="#ref-jullien">Jullien et al. (2023)</a> introduced a multi-hop reasoning to the same classification task and incorporated both BERT-based transformer models as well as large language models (LLM), namely GPT-3.5. Their preliminary results showed that BioBERT outperformed GPT3.5 with an F1-score of 0.644 compared to 0.604. Furthermore, the NLI4CT dataset and our MedNLI dataset have a common characteristic traits, such that the nature of the text (annotated by clinicians) include a wide use of acronyms for disease shorthand, treatment names (<a href="#ref-jullien">Jullien et al., 2023</a>), and other similar abbreviations.</p>
        <p>In terms of three class predictions inclusive of the neutral class, <a href="#ref-liang">Liang & Sonntag (2025)</a> explored the use of chain of though LLMs for explainable NLI to verify biomedical claims (hypothesis) using scientific studies (premise). While LLMs are beyond the scope of our model for this paper due to their computational and resource cost, they are still relevant and interdependent with performances of NLI tasks.</p>
      </section>
      <section aria-labelledby="sec-3-1">
        <h3 id="sec-3-1" tabIndex={-1}>{sections[3][1]}</h3>
        <ul>
        <li>Define Preprocess pipelines for dataset</li>
        <li>Remove symbols, special characters, and punctuation patterns with regex — completed</li>
        <li>Exploratory Data Analysis</li>
        <li>Apply Tokenisation</li>
        <li>Build random choice baseline model</li>
        <li>Vectorizations using TFIDF</li>
        <li>Vectorizations using Bag-of-Words</li>
        <li>Improve vectorization embeddings with Random Search</li>
        <li>Utilize FastTEXT word embedding library from Facebook AI — Unsuccessful</li>
        <li>Define & Train SVM Model</li>
        <li>Define and train Logistic Regression Model</li>
        <li>Hyper-parameter tuning for LR and SVM</li>
        <li>Extract Contextual Embeddings w/ transfer learned BioClinicalBert</li>
        <li>Define and train transfer-learned BERT model</li>
        <li>Define and train for DistilBERT</li>
        <li>Predict on Test Data</li>
        <li>Evaluate Results</li>
        <li>Train Model on BioClinicalBert — Unsuccessful due to computational limit in resource and process timeouts on accelerated environments.</li>
        </ul>
      </section>
      <section aria-labelledby="sec-4">
        <h2 id="sec-4" tabIndex={-1}>{sections[4][1]}</h2>
        <p>This study consists of building traditional NLP models and transformer models. We begin by establishing the baseline model to be the random-choice model which should theoretically have an accuracy of 33.33%. The classical NLP model used incorporate Support Vector Machine Classiers and Logistic Regression. The transformer based models uses the bi-directional encoder transformer model (BERT) to compare the differences in performance between classical NLP and machine learning approaches to transformer models.</p>
        <p>Support Vector Machines (SVM) create maximising separation hyperplanes to make classifications. While they inherently are binary classifiers, they can be extended to the three class case. We use TFIDF in combination with the SVM model to capitalize on the SVMs ability to handle high-dimensional data.</p>
        <p>Multinomial Logistic Regression models use a SoftMax function to output probabilistic predictions for each class. In this case, they are used with the Bag-of-Words (BoW) vectorizer.</p>
        <p>In terms of vector embeddings, Term Frequency – Inverse Document Frequency (TF–IDF) takes the most frequently distributed terms in the document and inverses the count on the premise that less frequent occurring words are the most important. Utilizing this embedding, we can eliminate potential recursive stopwords to simplify our input. However, medical premises are very short in terms of length and tokens, so it is important to determine upper and lower bounds of frequency such that we don’t down sample too much. A pitfall of this method is that some common but useful abbreviation used such as ‘dx’ for diagnosis or ‘sx’ for symptoms may be neglected.</p>
        <p>Furthermore, Bag of Words embeddings (BoW) was chosen with considerations for the nature of our premise including many medical abbreviations which may be frequently repeated. If there is frequent repeating overlap for certain abbreviations, it could potentially help the model in learning correlations between them in order to improve model performance. Conversely, A shortcoming of the BoW method is that it does not take into account the order of the words with respect to each other.</p>
        <p>Transformer-based models were implemented with the use of transfer learning, which was a method recommended by the dataset’s published author <a href="#ref-romanov">Romanov & Shivade (2018)</a> and adopted from the methodologies of <a href="#ref-seerat">Seerat et al. (2024)</a> and <a href="#ref-jullien">Jullien et al. (2023)</a>. We first implemented a smaller variant of the BERT model under the huggingface transformer framework called ‘bert-tiny’ adapted from (<a href="#ref-bhargava">Bhargava, Drozd, & Rogers, 2021</a>). The bidirectional embedding within the BERT family of models uses a deep bidirectional encoder to capture relationships in each direction around the token for context aware embeddings within the model. With this utilized a domain specific BERT-based contextual embedding tokenizer called Bio-ClinicalBERT which is pre-trained on clinical and biomedical text.</p>
        <p>Next, we adapted a larger DistilBERT variant developed by huggingface called ‘distilbert-base-uncased-finetuned-sst-2-english’. The distillation in DistilBERT refers to the way it was trained through knowledge distillation of a full BERT model. This implemented model has 67 million parameters and was trained with a learning rate of 1e-5 over 3 epochs. This configuration was recommended from the model source in huggingface.</p>
        <p>Training for both transformer based models were conducted locally using GPU acceleration natively on M3 silicon chips with metal performance shaders (mps).</p>
      </section>
      <section aria-labelledby="sec-5">
        <h2 id="sec-5" tabIndex={-1}>{sections[5][1]}</h2>
        <p>The dataset selected for this study is the MedNLI dataset first proposed by <a href="#ref-romanov">Romanov & Shivade (2018)</a> and publicly accessible via huggingface. It contains 14049 unique premise-hypothesis pairs with a training, validation, and test split of 80/10/10 percent. The premise was gathered and annotated by medical professionals and clinicians covering several medical categories such as diseases, symptom, and medication (<a href="#ref-romanov">Romanov & Shivade, 2018</a>). The target class is evenly distributed with three outcome classes, namely: entailment, contradiction, and neutral.</p>
        <div className={styles.scroll}><table id="tab-5-1">
        <caption>Table 5.1: MedNLI Data Summary</caption>
        <thead><tr><th scope="col">Sentence</th><th scope="col">Avg. length (tokens)</th><th scope="col">Max. length (tokens)</th></tr></thead>
        <tbody>
        <tr><th scope="row">Premise</th><td>20.0</td><td>202</td></tr>
        <tr><th scope="row">Hypothesis</th><td>5.8</td><td>20</td></tr>
        </tbody></table></div>
        <p>While this is not a large data set compared in context with large language models, data scarcity remains a present challenge in natural language inference for the medical domain (<a href="#ref-chowdhury">Chowdhury et al., 2020</a>).</p>
        <p><a href="#ref-herlihy">Herlihy & Rudinger (2021)</a> identified that MedNLI suffers from sentence artifacts attributed from annotators ablation. This is a common issue in many medical datasets that are crowd-constructed as characteristics of the annotator within the extracted text can allow classifiers to achieve results that are statistically greater than random guess (<a href="#ref-herlihy">Herlihy & Rudinger, 2021</a>). They found and confirmed in their research that MedNLI contains such semantic artifacts within the premise sentences. This is an issue because if these semantic and lexical artifacts are present, then we can not fully attribute good model performance to the model itself learning the relationship between premise and hypothesis, but rather learning the patterns and characteristics of the specific annotators of the premise, which could lead to inaccuracies and poor generalization.</p>
        <p>Furthermore, within these semantic artifacts, the premise of the MedNLI data has a wide variety of medical abbreviations that are used as to express a multitude of information such as symptoms, time, procedure, and health metrics, etc. that furthers the complexity of deriving meaningful relationships within the textual semantics. In the example premise given in <SectionLink href="#sec-5-1">section 5.1</SectionLink>, it is not immediately clear to the layman that ‘T3N2’ refers to a tumor stage and ‘dx’ stands for diagnosed.</p>
      </section>
      <section aria-labelledby="sec-5-1">
        <h3 id="sec-5-1" tabIndex={-1}>{sections[6][1]}</h3>
        <p>Data processing for traditional NLP methods such as Linear Regression models and Support Vector Classifiers required more extensive pre-processing than the transformer based models. For LR and SVM models, the premise and hypothesis were combined as a single text input before being vectorized with TFIDF and BoW while this step was not necessary for the transformer-based models. Premise cleaning required careful consideration for removal of special characters and symbols to retain certain useful information while removing noisy punctuation patterns. In the following example premise taken from the dataset:</p>
        <blockquote>Ex: “Colon CA: T3N2, dx 2 yrs ago, s/p resection ([**5-17**] LN+), mets to liver”</blockquote>
        <p>We must distinguish that the parenthesis and asterix between ‘5–17’ are a formatting pattern and should be removed, however symbols like the plus sign in ‘LN+’ denote a positive test and should not be removed.</p>
      </section>
      <section aria-labelledby="sec-6">
        <h2 id="sec-6" tabIndex={-1}>{sections[7][1]}</h2>
        <p>Modeling results shown in <a href="#fig-6-1">fig. 6.1</a> reveals that all the models outperformed the baseline model of random choice. The logistic regression model had the lowest overall weighted F1 score and Accuracy at 0.59. SVM and DistilBert showed similar performances with DistilBert being marginally higher in both F1 score (0.62) and accuracy (0.62) compared to 0.60 and 0.59. It is highlighted in <a href="#tab-6-1">table 6.1</a> that the compact tinyBERT model performed the best with weighted F1 score of 0.69 and accuracy of 0.69.</p>
        <div className={styles.scroll}><table id="tab-6-1">
        <caption>Table 6.1: Model Results</caption>
        <thead><tr><th scope="col">Model</th><th scope="col">Pre</th><th scope="col">Rec</th><th scope="col">F1</th><th scope="col">Acc</th></tr></thead>
        <tbody>
        <tr><th scope="row">Baseline</th><td>0.33</td><td>0.33</td><td>0.33</td><td>0.33</td></tr>
        <tr><th scope="row">LR</th><td>0.59</td><td>0.59</td><td>0.59</td><td>0.59</td></tr>
        <tr><th scope="row">SVM</th><td>0.61</td><td>0.59</td><td>0.60</td><td>0.59</td></tr>
        <tr className={styles.best}><th scope="row">BERT*</th><td>0.69</td><td>0.69</td><td>0.69</td><td>0.69</td></tr>
        <tr><th scope="row">DistilBERT</th><td>0.62</td><td>0.62</td><td>0.62</td><td>0.62</td></tr>
        </tbody></table></div>
        <p>With regards to class-wise classification errors, both the SVC model and the LR model were strong in terms of correctly classifying contradictions but made more of its misclassifications in the neutral and entailment category. This could be due to the fact that the distinction between neutral and entailment within the data may not always be clearly distinguished compared to the distinction between entailment and contradiction.</p>
        <p>Hyperparameter tuning using a random search with <var>k</var> = 5 fold cross validation found optimal hyperparameters for both SVM and LR models. The defined SVM model had a linear kernel function with a penalization term of <var>C</var> = 10. The optimal model structure found for the Logistic Regression model yielded a penalization of L2 Norm. Furthermore, for optimizing word embeddings with TF-IDF vectorization, the random search found that no TF-IDF application was most optimal. The maximum and minimum document frequency threshold found were both to be equal to one, meaning that all words were retained within the data. For the count vectorizer function for Bag-of-Words embeddings, the maximum document frequency was found to be 0.75 and minimum document frequency of 4 — meaning tokens appearing in at least 4 premises and less than 75% of the total premises will be retained. Furthermore, in both cases, we iterated through configurations of unigrams, bigrams, and tri-grams (most optimal for both). Further implementations of fastTEXT word embeddings that were pre-trained on clinical notes (BioWord2Vec) were not successfully implemented due to submodule inconsistencies between python packages within our runtime.</p>
        <p>In terms of the tinyBERT model, the use of context-aware pre-trained tokenizers were effective in capturing the semantic relationships within the premise as it improved our intermediate modeling results. The bioClinicalBERT tokenizer extracted from huggingface was able to effectively instill contextual embeddings that are applicable to our case as it was trained on the entirety of the MIMICIII medical database. Aside from using it only as a tokenizer, we also tried to implement it on our data as a transfer learning model, however the model itself timed out on both our local GPU runtime (mps) and the cloud GPU accelerated runtime (cuda).</p>
        <figure id="fig-6-1">
        <div className={styles.pair}>
        <Image src="/images/research/mnli/lr.png" alt="LR confusion matrix. Correct predictions for entailment, neutral and contradiction: 243, 271, 311." width={1115} height={908} sizes="(max-width: 640px) 92vw, 320px" />
        <Image src="/images/research/mnli/svc.png" alt="SVC confusion matrix. Correct predictions for entailment, neutral and contradiction: 222, 266, 292." width={1115} height={907} sizes="(max-width: 640px) 92vw, 320px" />
        </div>
        <figcaption>Figure 6.1: Confusion Matrices</figcaption></figure>
        <p>With respected to the confusion matrices shown in <a href="#fig-6-1">figure 6.1</a>, it is evident that the BERT model was significantly better at correctly predicting neutral and entailment compare to the SVM and LR models. While the class-wise errors for entailment and neutral are still higher compared to the contradiction class, the class-wise error rate was significantly lower from <a href="#fig-6-2">figure 6.2</a>.</p>
        <p>In terms of model training for transfer-learned models, trial and error for training configurations and learning rates were difficult to configure. Many negative intermediate results were produced. Following the general guideline of using a low learning rate for finetuning and a low epoch number (3 epochs) was preferred in terms of computational time and cost, as well as the risk of overfitting.</p>
        <p>Compared to the literature surveyed for this project and the results from <a href="#ref-seerat">Seerat et al. (2024)</a> and <a href="#ref-jullien">Jullien et al. (2023)</a>, our BERT model with a F-measure of 0.69 was able to outperformed the best BERT-based model from <a href="#ref-seerat">Seerat et al. (2024)</a> with an F-measure of 0.61. Furthermore, it was also higher in terms of F-score compared to the preliminary baseline results of their LLM GPT3.5 model (0.604) and the bioBERT model at 0.644 from <a href="#ref-jullien">Jullien et al. (2023)</a>.</p>
        <figure id="fig-6-2">
        <Image src="/images/research/mnli/bert.png" alt="BERT confusion matrix. Correct predictions for entailment, neutral and contradiction: 309, 316, 351." width={1138} height={916} sizes="(max-width: 640px) 92vw, 480px" />
        <figcaption>Figure 6.2: Confusion Matrix for BERT</figcaption></figure>
        <p>Although the BERT model faired comparably with similar research outcomes, the model is still not achieving high enough results.</p>
        <p>Furthermore, the NLP trials and approaches in this study do not mitigate domain specific NLI issues in the medical field well with high performance.</p>
        <p>In light of this, the NLP approaches and models experimented in this study do not effectively mitigate issues within the task of medical NLI. However it does serve as a basis for moving towards the use of LLMs within the medical field.</p>
      </section>
      <section aria-labelledby="sec-7">
        <h2 id="sec-7" tabIndex={-1}>{sections[8][1]}</h2>
        <p>As we hypothesized in <SectionLink href="#sec-2">section 2</SectionLink>, the BERT models were indeed more performant compared to the machine learning models. Furthermore, the use of pre-trained contextual embeddings were able to improve results in terms of F1 score and accuracy measures. Furthermore, it was surprising that the gridsearch determined no TF-IDF reduction was the most optimal — while it was expected that TF-IDF may not perform well on the premise data as each premise only had an average length of 20 tokens, it was an interesting finding to see that the randomized grid search pointed to keeping the entire feature space.</p>
        <p>Further modeling on similar medical NLI datasets should be conducted to measure generality across different datasets.</p>
        <p>The use of FastTEXT as a pre-trained word embedding would have been an insightful experimentation in terms of comparing with BoW and TF-IDF. Furthermore, the comparison of more BERT based models such as BioBERT could introduce more variety in terms of comparison within the BERT family. Moreover, small open sourced LLMs would be a natural extension to the next step of modeling if computing resources allowed for the training of these models.</p>
        <p>Given that the trajectory of development in utilization of medical focused large language models from Pre-trained Language Models (<a href="#ref-nazi">Nazi & Peng, 2024</a>), the basis of in NLI inference should present a good basis for progressing towards furthering clinical language tasks.</p>
        <p>As <a href="#ref-monea">Monea & Marginean (2021)</a> stated, MedNLI is currently the largest dataset for natural language inference within the clinical domain. With the given data limitations mentioned previously, an NLP framework or pipeline for effectively defining NLI data in the medical domain for both training and benchmarking would be a useful contribution towards medical NLI as a whole.</p>
      </section>
      <section aria-labelledby="references">
        <h2 id="references" tabIndex={-1}>{sections[9][1]}</h2>
        <ol className={styles.references}>
        <li id="ref-bhargava">Bhargava, P., Drozd, A., and Rogers, A. (2021). Generalization in NLI: Ways (Not) To Go Beyond Simple Heuristics. In Proceedings of the Second Workshop on Insights from Negative Results in NLP, pages 125–135, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.</li>
        <li id="ref-chowdhury">Chowdhury, S., Yu, P., and Luo, Y. (2020). Improving Medical NLI Using Context-Aware Domain Knowledge.</li>
        <li id="ref-herlihy">Herlihy, C. and Rudinger, R. (2021). MedNLI Is Not Immune: Natural Language Inference Artifacts in the Clinical Domain. <a href="https://arxiv.org/abs/2106.01491" target="_blank" rel="noopener noreferrer">arXiv:2106.01491</a> [cs].</li>
        <li id="ref-jullien">Jullien, M., Valentino, M., Frost, H., O’Regan, P., Landers, D., and Freitas, A. (2023). NLI4CT: Multi-Evidence Natural Language Inference for Clinical Trial Reports. <a href="https://arxiv.org/abs/2305.03598" target="_blank" rel="noopener noreferrer">arXiv:2305.03598</a> [cs].</li>
        <li id="ref-liang">Liang, S. and Sonntag, D. (2025). Explainable Biomedical Claim Verification with Large Language Models. <a href="https://arxiv.org/abs/2502.21014" target="_blank" rel="noopener noreferrer">arXiv:2502.21014</a> [cs].</li>
        <li id="ref-monea">Monea, A. M. and Marginean, A. N. (2021). Medical Question Entailment based on Textual Inference and Fine-tuned BioMed-RoBERTa. In 2021 IEEE 17th International Conference on Intelligent Computer Communication and Processing (ICCP), pages 319–326, Cluj-Napoca, Romania. IEEE.</li>
        <li id="ref-nazi">Nazi, Z. A. and Peng, W. (2024). Large Language Models in Healthcare and Medical Domain: A Review. Informatics, 11(3):57.</li>
        <li id="ref-romanov">Romanov, A. and Shivade, C. (2018). Lessons from Natural Language Inference in the Clinical Domain. <a href="https://arxiv.org/abs/1808.06752" target="_blank" rel="noopener noreferrer">arXiv:1808.06752</a> [cs].</li>
        <li id="ref-seerat">Seerat, A., Nasir, S., Wasim, M., and Garcia, N. M. (2024). Biomedical Natural Language Inference on Clinical trials using the BERT-based Models. Procedia Computer Science, 241:576–581.</li>
        </ol>
      </section>
    </ResearchPaper>
  );
}
