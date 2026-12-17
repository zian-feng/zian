---
title: "Lead Time Bias"
date: "2025-03-21"
tags: [survival analysis, health statistics, medical, heart disease, data modeling]
---

*Challenges in survival models with regards to chronic onset diseases*

Lead Time Bias is a systematic bias common in survival analysis, particularly in time-to-event models that can introduce inaccuracies in estimation of survival times which lead to inaccuracies in treatment effects.

To understand lead-time bias, we must first introduce the notion of bias in a statistical sense.

## What is Bias

In survival modeling, biases are common and can occur in many shapes and forms, such as [selection bias](https://catalogofbias.org/biases/selection-bias/), [recall bias](https://catalogofbias.org/biases/recall-bias/#:~:text=Recall%20bias%20is%20a%20systematic,by%20subsequent%20events%20and%20experiences.), [observer bias](https://catalogofbias.org/biases/observer-bias/), and so on.

In simple terms, bias can be defined as:

> the systematic over/under-estimation of a variable that is of interest.

For example, if we are trying to estimate a parameter $\psi$ which represents the true half-life decay of a painkiller, we estimate $\psi$ using the estimator $\psi^{\prime}$ which is derived from a sample of the patient population.

The estimator is unbiased if the expectation of the estimator is equal to the true value, such that:

$$
\mathbb{E}(\psi^{\prime}) = \psi
$$

$\mathbb{E}(\psi^{\prime}) \ne \psi$ implies the estimator is biased

## Onset Bias

Lead time bias or onset bias is the uncertainty introduced when the exact biological onset time of the disease is unknown.

In survival models, the common practice is to set the initial onset time as 0 and measure the time it takes for the disease to progress to the specific event that is being studied. However, with the initial onset time unobserved, this can be problematic as it can introduce inaccurate estimations of the time relative to the event of interest.

Lead time bias can be introduced by the experimental design of the study but it is also commonly attributed to the nature of chronic diseases where the exact onset time is difficult to measure.

## Experimental Design of Conventional Studies

In real-world scenarios, disease detection generally occurs through two methods:

1. Patients develops noticeable symptoms, prompting them to seek medical attention and undergo diagnostic testing which leads to disease detection.
2. Screenings and proactive tests are conducted on individuals who are deemed to have probable risk for the disease of interest even in the absence of symptoms which lead to early detection.

The key question is *whether early detection through screening translates into improved survival outcomes*. Screening often leads to the identification of diseases at an earlier stage, potentially enabling timely intervention. However, it’s crucial to discern whether the apparent extension of the time between diagnosis and symptom onset, known as lead time, genuinely corresponds to enhanced overall survival or if it merely reflects the earlier detection of the disease without a fundamental change in its course.

In the context of heart failure studies…

Given that the patient has an event (dies of disease), the patients who are introduced to the study at end-stage heart-failure will have a shorter follow-up period and therefore have an decreasing effect on the over-all survival probability and increase the hazard.

Conversely, if the patient was introduced to the study in an early/healthier stage, then they will have a longer follow-up period in which they increase the overall survival of heart failure and decrease the hazard.

## The Nature of Lead Time Bias in Chronic Illnesses

Unlike infectious diseases where the exact time of contraction and disease onset can be observed, heart failure is a good example of a chronic disease where the symptoms are developed gradually over time. The nature of this disease creates difficulties in determining the precise onset time.

Therefore, in many studies, the inclusion of time-varying covariates that can account for this bias is non-existent. In other words, a variable that measures the seriousness of the condition relative to the time of initial diagnoses is needed. Unknown onset times can inflate/deflate the time to event as it does not account for the stage of the disease.

Due of this confounding variation in the follow-up period, the accuracy of our survival and hazard models are affected. This is a problem that is common in modeling chronic diseases due to the challenges in measuring exact onset time, however, the inclusion of a potential variable or measurement of the seriousness of the patients illness at the initial time of diagnoses can alleviate this limitation.

## Accounting for Lead Time bias

While lead time bias is often an inherent nature of the disease that is being studied and it is difficult to improve upon the experimental design shortcomings of such biases, there are some methods to consider to account for lead time bias:

### Time-Varying Covariates

Allow for the inclusion of time-dependent variables in the model. For heart failure, this could involve incorporating variables that change over time, such as changes in risk factors or medication use.

### Flexible Parametric Models

parametric survival models that allow for gradual changes in the hazard function over time. These models can capture the non-proportional hazards and changing risk patterns associated with the gradual development of symptoms.

### Frailty Models

Frailty models introduce a random effect that captures unobserved heterogeneity among individuals. This can help account for variability in disease onset times that are not explained by observed covariates.

In summary, lead time bias represents a substantial obstacle in survival models, particularly evident in chronic onset diseases like heart failure, where the gradual progression of symptoms adds complexity to pinpointing exact onset times. While addressing the inherent challenges in experimental design may be elusive, incorporating time-varying covariates and utilizing flexible parametric or frailty models emerges as a promising approach to mitigate lead time bias and enhance the precision of survival and hazard models in the study of chronic illnesses.

…

— Z
