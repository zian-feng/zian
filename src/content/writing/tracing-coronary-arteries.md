---
title: "Tracing faint coronary arteries with ViT-based architectures"
date: "2025-05-18"
tags: [research, computer vision]
---

A coronary angiogram can show one stretch of an artery clearly and leave the next stretch barely visible. In my MSc thesis proposal, I wanted to see whether I could help a model trace both by giving it a simple extra cue about the image: how much the signal stands out from the noise in each area.

## What makes an artery hard to trace?

In coronary X-ray angiography, contrast dye makes the arteries that supply the heart visible on an X-ray. The dye can make some parts of a vessel stand out more than others, and the image flattens a 3D structure into 2D. That means vessels can overlap, and other structures, including the catheter, can look like part of the vessel you're trying to trace. [AngioNet paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC8433338/)

The task I picked was *segmentation*. Given a single X-ray, I want the model to draw a mask that marks which pixels belong to the arteries. For the comparison, I planned to use ARCADE, a public dataset of coronary angiograms with expert annotations. [ARCADE dataset paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC10764944/)

## Giving the transformer a clue about noise

My starting point was a Vision Transformer, or ViT. It splits the image into patches and uses attention to work out how much information to pull from other patches. That's useful here because a patch with a faint bit of artery may be easier to interpret if the model can also look at the clearer stretch it connects to. [Original Vision Transformer paper](https://arxiv.org/abs/2010.11929)

The change I proposed was to put an estimate of the signal-to-noise ratio (SNR) into the attention calculation itself. I'd estimate SNR around each pixel, then use the resulting map to adjust how much weight attention gives to different patches. The idea came in part from work that used SNR to guide a transformer when enhancing low-light photos. I wanted to see if a similar cue would help with drawing a vessel mask. [SNR-aware low-light image enhancement](https://openaccess.thecvf.com/content/CVPR2022/papers/Xu_SNR-Aware_Low-Light_Image_Enhancement_CVPR_2022_paper.pdf)

One of the things I wanted to test was how local that estimate should be. I'd try different neighbourhood sizes around each pixel and compare them with an estimate based on the whole image. A small window might pick up a thin branch that gets lost in a larger window, but it could also overreact to a bright edge. Even a dark border around the X-ray could skew the estimate, so checking the effect of cropping was part of the plan.

## How I'd tell if it helped

I'd compare the SNR-aware model with the same ViT without the extra cue. That comparison would help me see what the SNR term actually adds. I'd also compare it with AngioNet, a convolutional model built for segmenting vessels in angiograms. [AngioNet paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC8433338/)

The main scores I'd look at are Dice and intersection over union (IoU), which both measure how closely the predicted mask overlaps the expert annotation. I'd also look at precision and recall to see whether the model is drawing extra vessels or missing real ones. The part I'm most curious about is what happens to the faint branches. If the mask gets better around the big, obvious vessels but still drops the thin ones, I'd want to know whether the noise estimate is part of the reason.
