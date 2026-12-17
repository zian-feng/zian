import Image from "next/image";
import Formula from "@/components/research/Formula";
import ResearchPaper from "@/components/research/ResearchPaper";
import styles from "@/components/research/paper.module.css";
import { heartFailure } from "@/content/research";
import { linkProps } from "@/lib/links";

export const metadata = { title: heartFailure.title };

const sections = [
  ["sec-1", "1 Introduction"],
  ["sec-2", "2 Data"],
  ["sec-3", "3 Methodology"],
  ["sec-4", "4 Results"],
  ["sec-4-1", "4.1 Cox-Proportional Hazard (Full Model)"],
  ["sec-4-2", "4.2 Cox-Proportional Hazard (Reduced Model)"],
  ["sec-4-3", "4.3 Checking Model Assumptions"],
  ["sec-5", "5 Limitations"],
  ["sec-5-1", "5.1 Experimental Design Limitations"],
  ["sec-5-2", "5.2 Lead Time / Onset Time Bias"],
  ["sec-6", "6 Conclusions"],
  ["references", "References"],
  ["appendix-a", "7 Appendix A"],
] as const;

export default function HeartFailurePaper() {
  return (
    <ResearchPaper
      paper={heartFailure}
      author="Dao Feng, Jinqi Guo, et al."
      department="Department of Mathematics"
      details={<>Prof. Kevin McGregor · <time dateTime={heartFailure.submittedOn}>April 14, 2023</time></>}
      sections={sections}
    >
      <section aria-labelledby="sec-1">
        <h2 id="sec-1" tabIndex={-1}>{sections[0][1]}</h2>
        <p>Heart failure is a medical condition characterized by the inability of the heart to pump blood efficiently, leading to symptoms such as shortness of breath, fatigue, and fluid retention. It results from various factors such as high blood pressure, diabetes, and some indicators from blood tests, among other underlying health issues. The prevalence of heart failure is high worldwide and particularly so in Ontario, Canada, where around 250,000 individuals are affected (<a href="#ref-5">HQO 2019</a>). Despite treatment advancements, heart failure remains a significant public health concern as it is a leading cause of death and disability (<a href="#ref-1">Bragazzi, et al., 2021</a>). Therefore, identifying the risk factors associated with mortality is critical. This study aims to comprehensively analyze various potential covariates, including demographic, clinical and lifestyle factors, to understand their impact on the hazards and survival probability of death from heart failure.</p>
      </section>

      <section aria-labelledby="sec-2">
        <h2 id="sec-2" tabIndex={-1}>{sections[1][1]}</h2>
        <p>The time-to-event dataset utilized in our research is sourced from the <a href="#ref-4">UCI Learning Repository</a> and includes a total of 299 observed patients diagnosed with heart failure admitted to the Institute of Cardiology and Allied hospital in Faisalabad, Pakistan. Out of all the patients observed, 105 patients were female and the remaining 194 patients were male. The event of interest in our study is death caused by heart failure in which 96 cases of deaths were observed and 203 cases were censored.</p>
        <p>The datasets consist of 13 variables of binary, categorical, and numerical variables that describe general information about the subjects such as age and sex, as well as clinical features that describe the patients’ medical condition.</p>
        <p>The time-to-event is the follow-up period which is defined as the time interval between the initial diagnoses (time of inclusion into the study) and the last recorded observation (death or censoring time).</p>
        <p>For the purpose of our analysis, data wrangling techniques were employed to ensure the integrity of the analysis in which certain variables were modified. In addition, all the continuous variables of the original dataset were standardised due to the differences in their respective units.</p>
        <p>The covariate Ejection Fraction is a continuous variable in the original dataset, measuring the percentage of blood that an individual’s heart pumps each time it beats, was converted into an ordinal class (<Formula tex="EF \le 40" />, <Formula tex="40 \lt EF \le 55" />, <Formula tex="55 \lt EF \le 70" />, <Formula tex="EF \gt 70" />) in accordance to the guidelines referenced from <a href="#ref-2">Penn Medicine</a>.</p>
        <div className={styles.scroll}>
          <table id="table-0">
            <caption>Heart failure clinical records</caption>
            <thead>
              <tr><th scope="col">Clinical Features</th><th scope="col">Description</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Age</th><td className="text-left">age of the patient (years)</td></tr>
              <tr><th scope="row">Anaemia</th><td className="text-left">decrease of red blood cells or hemoglobin (boolean)</td></tr>
              <tr><th scope="row">High Blood Pressure</th><td className="text-left">if the patient has hypertension (boolean)</td></tr>
              <tr><th scope="row">Creatinine Phosphokinase (CPK)</th><td className="text-left">level of the CPK enzyme in the blood (mcg/L)</td></tr>
              <tr><th scope="row">Diabetes</th><td className="text-left">if the patient has diabetes (boolean)</td></tr>
              <tr><th scope="row">Ejection Fraction</th><td className="text-left">percentage of blood leaving the heart at each contraction (percentage)</td></tr>
              <tr><th scope="row">Platelets</th><td className="text-left">platelets in the blood (kiloplatelets/mL)</td></tr>
              <tr><th scope="row">Sex</th><td className="text-left">woman or man (binary)</td></tr>
              <tr><th scope="row">Serum Creatinine</th><td className="text-left">level of serum creatinine in the blood (mg/dL)</td></tr>
              <tr><th scope="row">Serum Sodium</th><td className="text-left">level of serum sodium in the blood (mEq/L)</td></tr>
              <tr><th scope="row">Smoking</th><td className="text-left">if the patient smokes or not (boolean)</td></tr>
              <tr><th scope="row">Time</th><td className="text-left">follow-up period (days)</td></tr>
              <tr><th scope="row">Death [Target Event]</th><td className="text-left">if the patient deceased during the follow-up period (boolean)</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="sec-3">
        <h2 id="sec-3" tabIndex={-1}>{sections[2][1]}</h2>
        <p>The present analysis relies heavily on the use of Kaplan-Meier estimators to compare and visualize survival probabilities among levels within categorical covariates. To estimate the variance of the Kaplan-Meier curve, we employ Greenwood’s formula, which is used to build the confidence interval at each value of t. Given that our dataset comprises 96 observed events out of 299 observations, and that it contains a high proportion of censored data, it may not be appropriate to fit any parametric models. Therefore, we employ a Cox proportional hazards regression model:</p>
        <Formula display tex="\lambda_i(t,x_i) = \lambda_0(t)\exp\{x_i^T\beta\}" />
        <p>(where <Formula tex="\lambda_0(t)" /> is the baseline hazard)</p>
        <p>Which is a semi-parametric method that allows for a more reasonable analysis of this dataset. The Cox proportional hazards model assumes that the hazard ratio between two individuals with different predictors does not depend on time.</p>
        <p>To examine this assumption, we use both log-log plots and Schoenfeld residuals in our study. We expect to observe parallel log-log plots for categorical variables and obtain large p-values for all variables in the Schoenfeld residuals test. As previously mentioned, the dataset includes 11 covariates that are all considered relevant to the survival times of heart failure. To avoid biases resulting from a lack of understanding of medical expertise, we use LASSO regression to select significant variables from these covariates.</p>
      </section>

      <section aria-labelledby="sec-4">
        <h2 id="sec-4" tabIndex={-1}>{sections[3][1]}</h2>
        <p>The survival curve before modelling, displayed as below in <a href="#fig-1">Fig. 1</a>, shows a gradual and flat trend. The curve indicates that heart failure is a condition that has high survival probability and long survival times, as inferred from the available recorded survival durations.</p>
        <p>Kaplan-Meier survival curve as given by the formula:</p>
        <Formula display tex="\hat{S} = \prod_{j:t_j \le t}(1-d_j/n_j)" />
        <p>where <Formula tex="d_j/n_j" /> is the estimated hazard for <Formula tex="j" />.</p>
        <figure id="fig-1">
          <a href="/images/research/heart-failure/kaplan-meier.png" className="block">
            <Image src="/images/research/heart-failure/kaplan-meier.png" alt="Kaplan–Meier survival estimate with dashed confidence limits over the follow-up period" width={887} height={592} sizes="(min-width: 528px) 480px, 100vw" className="bg-white" />
          </a>
          <figcaption>Figure 1: Overall survival curve prior to modelling</figcaption>
        </figure>
      </section>

      <section aria-labelledby="sec-4-1">
        <h3 id="sec-4-1" tabIndex={-1}>{sections[4][1]}</h3>
        <Formula display tex="\begin{aligned}\hat{\lambda}_i(t,x_i) = \hat{\lambda}_0(t)\exp\{&x_{i1}\hat{\beta}_{age}+x_{i2}\hat{\beta}_{CPK}+x_{i3}\hat{\beta}_{EF}\\ &+x_{i4}\hat{\beta}_{platelets}+x_{i5}\hat{\beta}_{SCR}+x_{i6}\hat{\beta}_{SSO}\\ &+x_{i7}\hat{\beta}_{anaemia}+x_{i8}\hat{\beta}_{diabetes}+x_{i9}\hat{\beta}_{HBP}\\ &+x_{i10}\hat{\beta}_{sex}+x_{i11}\hat{\beta}_{smoking}\}\end{aligned}" />
        <p>The full cox proportional hazards regression model showed significant results for some covariates among the various included in the analysis. However, as the model is semi-parametric, the focus is on the parametric part, which is the hazard ratio, represented by the <Formula tex="\exp\{x_i^T\hat{\beta}\}" />. Thus, the significance of covariates is not solely based on their p-values but also on their corresponding <Formula tex="\hat{\beta}" /> values that should make the hazard ratio meaningful.</p>
        <div className={styles.scroll}>
          <table id="table-1">
            <caption>Table 1: Full Model</caption>
            <thead>
              <tr><th scope="col">Characteristic</th><th scope="col">Hazard Ratio</th><th scope="col">95% C.I.</th><th scope="col">p-value</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">age</th><td className="whitespace-nowrap">1.67</td><td className="whitespace-nowrap">(1.35, 2.07)</td><td className="whitespace-nowrap">&lt;0.001</td></tr>
              <tr><th scope="row">CPK</th><td className="whitespace-nowrap">1.20</td><td className="whitespace-nowrap">(0.99, 1.46)</td><td className="whitespace-nowrap">0.060</td></tr>
              <tr><th scope="row">EF</th><td className="whitespace-nowrap">0.69</td><td className="whitespace-nowrap">(0.48, 0.99)</td><td className="whitespace-nowrap">0.042</td></tr>
              <tr><th scope="row">platelets</th><td className="whitespace-nowrap">0.97</td><td className="whitespace-nowrap">(0.78, 1.20)</td><td className="whitespace-nowrap">0.8</td></tr>
              <tr><th scope="row">SCR</th><td className="whitespace-nowrap">1.35</td><td className="whitespace-nowrap">(1.19, 1.55)</td><td className="whitespace-nowrap">&lt;0.001</td></tr>
              <tr><th scope="row">SSO</th><td className="whitespace-nowrap">0.77</td><td className="whitespace-nowrap">(0.64, 0.93)</td><td className="whitespace-nowrap">0.008</td></tr>
              <tr><th scope="row">anaemia</th><td className="whitespace-nowrap">1.52</td><td className="whitespace-nowrap">(0.99, 2.33)</td><td className="whitespace-nowrap">0.053</td></tr>
              <tr><th scope="row">diabetes</th><td className="whitespace-nowrap">1.13</td><td className="whitespace-nowrap">(0.73, 1.75)</td><td className="whitespace-nowrap">0.6</td></tr>
              <tr><th scope="row">HBP</th><td className="whitespace-nowrap">1.65</td><td className="whitespace-nowrap">(1.08, 2.52)</td><td className="whitespace-nowrap">0.022</td></tr>
              <tr><th scope="row">sex</th><td className="whitespace-nowrap">0.91</td><td className="whitespace-nowrap">(0.56, 1.48)</td><td className="whitespace-nowrap">0.7</td></tr>
              <tr><th scope="row">smoking</th><td className="whitespace-nowrap">1.16</td><td className="whitespace-nowrap">(0.71, 1.90)</td><td className="whitespace-nowrap">0.6</td></tr>
            </tbody>
          </table>
        </div>
        <p>After the process of selection under the LASSO approach, seven covariates stand out. They are age, CPK, EF, SCR, SSO, anaemia, HBP. By examining both hazard ratio and p-values accordingly, they are remained for further analysis, and other insignificant variables are removed from the model.</p>
        <p>It is noted that anaemia and HBP are both categorical with 2 levels, an interaction term between them is included as well.</p>
      </section>

      <section aria-labelledby="sec-4-2">
        <h3 id="sec-4-2" tabIndex={-1}>{sections[5][1]}</h3>
        <Formula display tex="\begin{aligned}\hat{\lambda}_i(t,x_i) = \hat{\lambda}_0(t)\exp\{&x_{i1}\hat{\beta}_{age}+x_{i2}\hat{\beta}_{CPK}+x_{i3}\hat{\beta}_{EF}\\ &+x_{i4}\hat{\beta}_{SCR}+x_{i5}\hat{\beta}_{SSO}+x_{i6}\hat{\beta}_{anaemia}\\ &+x_{i7}\hat{\beta}_{HBP}+x_{i8}\hat{\beta}_{anaemia * HBP}\}\end{aligned}" />
        <div className={styles.scroll}>
          <table id="table-2">
            <caption>Table 2: Reduced Model</caption>
            <thead>
              <tr><th scope="col">Characteristic</th><th scope="col">Hazard Ratio</th><th scope="col">95% C.I.</th><th scope="col">p-value</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">age</th><td className="whitespace-nowrap">1.63</td><td className="whitespace-nowrap">(1.33, 2.00)</td><td className="whitespace-nowrap">&lt;0.001</td></tr>
              <tr><th scope="row">CPK</th><td className="whitespace-nowrap">1.21</td><td className="whitespace-nowrap">(0.99, 1.46)</td><td className="whitespace-nowrap">0.057</td></tr>
              <tr><th scope="row">EF</th><td className="whitespace-nowrap">0.68</td><td className="whitespace-nowrap">(0.48, 0.98)</td><td className="whitespace-nowrap">0.039</td></tr>
              <tr><th scope="row">SCR</th><td className="whitespace-nowrap">1.35</td><td className="whitespace-nowrap">(1.18, 1.54)</td><td className="whitespace-nowrap">&lt;0.001</td></tr>
              <tr><th scope="row">SSO</th><td className="whitespace-nowrap">0.77</td><td className="whitespace-nowrap">(0.64, 0.92)</td><td className="whitespace-nowrap">0.005</td></tr>
              <tr><th scope="row">anaemia</th><td className="whitespace-nowrap">1.51</td><td className="whitespace-nowrap">(0.99, 2.30)</td><td className="whitespace-nowrap">0.056</td></tr>
              <tr><th scope="row">HBP</th><td className="whitespace-nowrap">1.65</td><td className="whitespace-nowrap">(1.08, 2.51)</td><td className="whitespace-nowrap">0.020</td></tr>
            </tbody>
          </table>
        </div>
        <p>This model provides valuable insights into the factors that influence the hazard of death for patients with heart failure. Ejection Fraction (EF), a crucial indicator of heart function, was analyzed as an ordinal variable with four levels. With each increase in EF level, the hazard of death decreased by 32%, indicating that better heart function was linked to lower death risk. The SSO, which reflects blood sodium levels, had an expected negative association with the hazard of death, with a one-unit decrease leading to a 24% decrease in hazard. Age and CPK level (an indicator for injury of the heart) are positively associated with the hazard of death, with a one-year increase in age resulting in a 64% increase in the hazard of death and a one-unit increase in CPK level leading to a 22% increase. SCR, an indicator to examine the health status for kidneys, also has a positive relationship with the hazard of death. With a one-unit increase in SCR, the hazard increases by 27%. On the other hand, patients with anaemia and high blood pressure (HBP) have significantly higher hazards of death than those without these conditions, with anaemia associated with an 81% higher hazard and HBP with a 105% higher hazard. However, the interaction between anaemia and HBP is not significant, suggesting that the effect of anaemia on the hazard of death is similar for patients with and without HBP.</p>
        <p>The plot shown in <a href="#fig-2">Fig. 2</a> depicts the association between the categorical variables HBP and anaemia and their respective effects while maintaining a constant value for the other covariates. The reference group, comprised of individuals without high blood pressure or anaemia, exhibits the highest survival probability. Conversely, patients with either high blood pressure or anaemia exhibit lower survival rates relative to the reference group, while patients with both conditions exhibit the lowest survival probability, consistent with expectations.</p>
        <figure id="fig-2">
          <a href="/images/research/heart-failure/hbp-anaemia.jpg" className="block">
            <Image src="/images/research/heart-failure/hbp-anaemia.jpg" alt="Four survival curves grouped by high blood pressure and anaemia" width={807} height={539} sizes="(min-width: 528px) 480px, 100vw" className="bg-white" />
          </a>
          <figcaption>Figure 2: The survival curves with levels of HBP and anaemia</figcaption>
        </figure>
        <p>Additionally, <a href="#fig-3">Fig. 3</a> below portrays the survival curves for the ordinal covariate EF with four levels. The green curve corresponds to the normal range of EF between 55 and 70 and exhibits the highest survival probability. The red and black curves represent EF levels below the normal range, indicating previous heart damage and confirming the diagnosis of heart failure, respectively. As anticipated, survival probability decreases as the EF level decreases.</p>
        <figure id="fig-3">
          <a href="/images/research/heart-failure/ejection-fraction.jpg" className="block">
            <Image src="/images/research/heart-failure/ejection-fraction.jpg" alt="Survival curves for ejection fractions at or below 40%, above 40% through 55%, and above 55% through 70%" width={807} height={539} sizes="(min-width: 528px) 480px, 100vw" className="bg-white" />
          </a>
          <figcaption>Figure 3: Survival curves by ejection fraction</figcaption>
        </figure>
      </section>

      <section aria-labelledby="sec-4-3">
        <h3 id="sec-4-3" tabIndex={-1}>{sections[6][1]}</h3>
        <div className={styles.scroll}>
          <table id="table-3">
            <caption>Table 3: χ² Test</caption>
            <thead>
              <tr><th scope="col">Characteristic</th><th scope="col">χ²</th><th scope="col">Degrees of freedom</th><th scope="col">p-value</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">age</th><td className="whitespace-nowrap">0.0763</td><td className="whitespace-nowrap">1</td><td className="whitespace-nowrap">0.78</td></tr>
              <tr><th scope="row">CPK</th><td className="whitespace-nowrap">0.8376</td><td className="whitespace-nowrap">1</td><td className="whitespace-nowrap">0.36</td></tr>
              <tr><th scope="row">EF</th><td className="whitespace-nowrap">0.0850</td><td className="whitespace-nowrap">1</td><td className="whitespace-nowrap">0.77</td></tr>
              <tr><th scope="row">SCR</th><td className="whitespace-nowrap">0.7984</td><td className="whitespace-nowrap">1</td><td className="whitespace-nowrap">0.37</td></tr>
              <tr><th scope="row">SSO</th><td className="whitespace-nowrap">0.0686</td><td className="whitespace-nowrap">1</td><td className="whitespace-nowrap">0.79</td></tr>
              <tr><th scope="row">anaemia</th><td className="whitespace-nowrap">0.0933</td><td className="whitespace-nowrap">1</td><td className="whitespace-nowrap">0.76</td></tr>
              <tr><th scope="row">HBP</th><td className="whitespace-nowrap">0.1485</td><td className="whitespace-nowrap">1</td><td className="whitespace-nowrap">0.70</td></tr>
              <tr><th scope="row">GLOBAL</th><td className="whitespace-nowrap">2.7444</td><td className="whitespace-nowrap">7</td><td className="whitespace-nowrap">0.91</td></tr>
            </tbody>
          </table>
        </div>
        <p><a href="#table-3">Table 3</a> shows the chi-squared test for each feature in our reduced model.</p>
        <p>Log-log plots were created for the two categorical covariates high blood pressure and anaemia using KM estimates. It is observed that both plots show a proportional pattern (refer to <a href="#appendix-a">Appendix A</a>) after approximately day 20. However, it is noted that the dataset analyzed for this study is small and not well distributed, which could be a reason for the non-parallel before day 20.</p>
        <p>The Schoenfeld residuals test is designed to examine whether the proportional hazards assumption of the model is met. The null hypothesis of this test is that the proportional hazards assumption holds, and thus, large p-values are expected for all variables. The test statistics reveal that we have evidence supporting the null hypothesis (refer to <a href="#appendix-a">Appendix A</a>).</p>
      </section>

      <section aria-labelledby="sec-5">
        <h2 id="sec-5" tabIndex={-1}>{sections[7][1]}</h2>
        <p>In terms of limitations to our proposed model, the overall accuracy and statistical confidence of our inference is limited by the data set by factors of experimental design and the chronic nature of the disease which introduces variations in our estimations of survival probability and hazard levels.</p>
      </section>

      <section aria-labelledby="sec-5-1">
        <h3 id="sec-5-1" tabIndex={-1}>{sections[8][1]}</h3>
        <p>We must first recognize that the sample size of the dataset is relatively small with only 299 observations, of which a large portion of it (203 observations) were censored. Furthermore, given that this is an observational study, there is a degree of sampling bias in which the data is not representative of the overall population.</p>
        <p>Ideally, it is desired to have data from multiple hospitals in multiple countries, spanning multiple continents, amongst different demographics to be able to capture the variations between the overall population. However, the data used in this model was solely collected at one hospital, which limits our interpretation and inference in terms of losing generality to other geographical locations.</p>
        <p>Furthermore, given that it is a retrospective study and there is no randomization in the sampling process, therefore our data is prone to selection bias introduced by the specific inclusion criteria in the study design which only include patients who are:</p>
        <ol className="my-4 list-decimal pl-5">
          <li>of age 40 years and older,</li>
          <li>has Left Ventricular Systolic Dysfunction of NYHA class III or class IV.</li>
        </ol>
        <p>The <a href="#ref-3">New York Heart Association (NYHA)</a> classifies the stages of heart failure into four classes with class IV being the most serious.</p>
        <p>With this in mind, by the nature of the design of this study and how the dataset was created, we can not infer our model results and findings to patients outside of this inclusion criteria.</p>
        <p>There is a loss of generality in terms of Heart Failure Survival for patients who do not meet this criteria - meaning patients who are younger than 40 years old and have Left Ventricular systolic dysfunction of (Class I or Class II).</p>
      </section>

      <section aria-labelledby="sec-5-2">
        <h3 id="sec-5-2" tabIndex={-1}>{sections[9][1]}</h3>
        <p>Unlike infectuous diseases where the exact time of contraction and disease onset can be observed, heart failure is a chronic disease such that the symptoms are developed gradually over time. This nature of the disease creates difficulties in determining the precise onset time. Therefore, in our study, we do not have a variable that measures the seriousness of the condition relative to the time of initial diagnoses. Although we know that patients included in the study are either of the NYHA Class III or IV, it is not clear which stage these patients belong to at their initial diagnoses. This poses a challenge by introducing an uncertain variability to our model.</p>
        <p>Given that the patient has an event (dies of heart failure), the patients who are introduced to the study at end-stage heart-failure (left diagram) will have a shorter follow-up period and therefore have an decreasing effect on the overall survival probability and increase the hazard. Conversely, if the patient was introduced to the study in an early/healthier stage (right diagram), then they will have a longer follow-up period in which they increase the overall survival of heart failure and decrease the hazard.</p>
        <p>Due of this confounding variation in the follow-up period, the accuracy of our survival and hazard models are affected. This is a problem that is common in modeling chronic diseases due to the challenges in measuring exact onset time, however, the inclusion of a potential variable or measurement of the seriousness of the patients illness at the initial time of diagnoses can alleviate this limitation.</p>
        <figure className={styles.pair}>
          <a href="/images/research/heart-failure/late-entry.png" className="block">
            <Image src="/images/research/heart-failure/late-entry.png" alt="Late entry into the study leaves a shorter interval before the event" width={1551} height={651} sizes="(min-width: 640px) 316px, 100vw" className="bg-white" />
          </a>
          <a href="/images/research/heart-failure/early-entry.png" className="block">
            <Image src="/images/research/heart-failure/early-entry.png" alt="Early entry leaves a longer interval before the same event" width={1551} height={651} sizes="(min-width: 640px) 316px, 100vw" className="bg-white" />
          </a>
        </figure>
      </section>

      <section aria-labelledby="sec-6">
        <h2 id="sec-6" tabIndex={-1}>{sections[10][1]}</h2>
        <p>As we have presented in our research findings, our cox-proportional hazard model identified high blood pressure and anaemia as two of the most significant risk factors associated with increased hazards of mortality from heart failure. Individuals with high blood pressure and anaemia have been found to have lower survival probabilities than those without these conditions. Additionally, age is also a significant covariate that contributes to the death from heart failure, as it is a natural cause of mortality. Another important feature is ejection fraction such that low ejection fraction below 40 percent suggest relatively dangerous risks to heart failure and can significantly increase the hazards of death from heart failure.</p>
        <p>Given the limitations to our dataset, a more comprehensive list of features should be collected and improvements to the experimental design aspects such as wider inclusion criterions and bigger samples randomized to the general population should be utilized in effort to produce models without the loss of generality. Furthermore, in consideration to the difficulties of capturing exact disease onset times in a chronic illness like heart failure, a more comprehensive and informative dataset should be explored in effort to produce more statistically accurate models in regards to overall survival.</p>
      </section>

      <section aria-labelledby="references">
        <h2 id="references" tabIndex={-1}>{sections[11][1]}</h2>
        <ol className={styles.references}>
          <li id="ref-1">[1] Bragazzi, N. L., Zhong, W., Shu, J., Abu Much, A., Lotan, D., Grupper, A., Younis, A., Dai, H. (2021). Burden of heart failure and underlying causes in 195 countries and territories from 1990 to 2017. European Journal of Preventive Cardiology, 28(15), 1682-1690. <a {...linkProps("https://doi.org/10.1093/eurjpc/zwaa147")}>https://doi.org/10.1093/eurjpc/zwaa147</a></li>
          <li id="ref-2">[2] Ejection Fraction: What the Numbers Mean. (n.d.). Penn Medicine. Retrieved April 15, 2023, from <a {...linkProps("https://www.pennmedicine.org/updates/blogs/heart-and-vascular-blog/2022/april/ejection-fraction-what-the-numbers-mean")}>https://www.pennmedicine.org/updates/blogs/heart-and-vascular-blog/2022/april/ejection-fraction-what-the-numbers-mean</a></li>
          <li id="ref-3">[3] Table: New York heart association (NYHA) classification of heart failure. (n.d.). Merck Manuals Professional Edition. Retrieved April 15, 2023, from <a {...linkProps("https://www.merckmanuals.com/en-ca/professional/multimedia/table/new-york-heart-association-nyha-classification-of-heart-failure")}>https://www.merckmanuals.com/en-ca/professional/multimedia/table/new-york-heart-association-nyha-classification-of-heart-failure</a></li>
          <li id="ref-4">[4] UCI Machine Learning Repository: Heart failure clinical records Data Set. (n.d.). Uci.edu. Retrieved April 15, 2023, from <a {...linkProps("https://archive.ics.uci.edu/ml/datasets/Heart+failure+clinical+records")}>https://archive.ics.uci.edu/ml/datasets/Heart+failure+clinical+records</a></li>
          <li id="ref-5">[5] Health Quality Ontario (2019). Heart Failure Care in the Community for Adults. Available from: <a {...linkProps("https://www.hqontario.ca/Portals/0/documents/evidence/quality-standards/qsheart-failure-quality-standard-en.pdf")}>https://www.hqontario.ca/Portals/0/documents/evidence/quality-standards/qsheart-failure-quality-standard-en.pdf</a></li>
        </ol>
      </section>

      <section aria-labelledby="appendix-a">
        <h2 id="appendix-a" tabIndex={-1}>{sections[12][1]}</h2>
        <h3>Schoenfeld Residual Plots</h3>
        <figure className={styles.pair}>
          <a href="/images/research/heart-failure/residuals-1.jpg" className="block">
            <Image src="/images/research/heart-failure/residuals-1.jpg" alt="Schoenfeld residual plot 1 of 7, showing the estimated coefficient over time" width={807} height={539} sizes="(min-width: 640px) 316px, 100vw" className="bg-white" />
          </a>
          <a href="/images/research/heart-failure/residuals-2.jpg" className="block">
            <Image src="/images/research/heart-failure/residuals-2.jpg" alt="Schoenfeld residual plot 2 of 7, showing the estimated coefficient over time" width={807} height={539} sizes="(min-width: 640px) 316px, 100vw" className="bg-white" />
          </a>
          <a href="/images/research/heart-failure/residuals-3.jpg" className="block">
            <Image src="/images/research/heart-failure/residuals-3.jpg" alt="Schoenfeld residual plot 3 of 7, showing the estimated coefficient over time" width={807} height={539} sizes="(min-width: 640px) 316px, 100vw" className="bg-white" />
          </a>
          <a href="/images/research/heart-failure/residuals-4.jpg" className="block">
            <Image src="/images/research/heart-failure/residuals-4.jpg" alt="Schoenfeld residual plot 4 of 7, showing the estimated coefficient over time" width={807} height={539} sizes="(min-width: 640px) 316px, 100vw" className="bg-white" />
          </a>
          <a href="/images/research/heart-failure/residuals-5.jpg" className="block">
            <Image src="/images/research/heart-failure/residuals-5.jpg" alt="Schoenfeld residual plot 5 of 7, showing the estimated coefficient over time" width={807} height={539} sizes="(min-width: 640px) 316px, 100vw" className="bg-white" />
          </a>
          <a href="/images/research/heart-failure/residuals-6.jpg" className="block">
            <Image src="/images/research/heart-failure/residuals-6.jpg" alt="Schoenfeld residual plot 6 of 7, showing the estimated coefficient over time" width={807} height={539} sizes="(min-width: 640px) 316px, 100vw" className="bg-white" />
          </a>
          <a href="/images/research/heart-failure/residuals-7.jpg" className="block">
            <Image src="/images/research/heart-failure/residuals-7.jpg" alt="Schoenfeld residual plot 7 of 7, showing the estimated coefficient over time" width={807} height={539} sizes="(min-width: 640px) 316px, 100vw" className="bg-white" />
          </a>
        </figure>
        <h3>Log-Log Plots</h3>
        <figure className={styles.pair}>
          <a href="/images/research/heart-failure/log-log-anaemia.jpg" className="block">
            <Image src="/images/research/heart-failure/log-log-anaemia.jpg" alt="Log-log survival curves grouped by anaemia status" width={807} height={539} sizes="(min-width: 640px) 316px, 100vw" className="bg-white" />
          </a>
          <a href="/images/research/heart-failure/log-log-hbp.jpg" className="block">
            <Image src="/images/research/heart-failure/log-log-hbp.jpg" alt="Log-log survival curves grouped by high blood pressure status" width={807} height={539} sizes="(min-width: 640px) 316px, 100vw" className="bg-white" />
          </a>
        </figure>
      </section>
    </ResearchPaper>
  );
}
