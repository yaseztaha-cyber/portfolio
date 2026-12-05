import type { ResearchEntry } from "./types";
import { T } from "./projects/core";

/**
 * Research & engineering stories. `content: null` renders an honest "awaiting documented evidence" slot.
 * Fill a field with text (or a list) when real evidence exists — never before.
 */
export const research: ResearchEntry[] = [
  {
    slug: "bio-brown",
    name: "Bio Brown",
    tagline: "Smart, sustainable food packaging — cauliflower preservation",
    maturity: "Experiment in progress",
    status: "In progress",
    theme: T("#20160F", "#F3E9DD", "#B77B50", "#D7FF47", "#20160F", "dark"),
    iterations: ["Cauli-Sense", "MycoShield 2.0", "Bio Brown"],
    images: [],
    fields: [
      { label: "Research question", content: "Can smart, sustainable packaging slow the deterioration of cauliflower? (Working question — exact wording to be confirmed from the capstone documents.)" },
      { label: "Rationale", content: null },
      { label: "Scientific background", content: null },
      { label: "Design", content: null },
      { label: "Materials", content: null },
      { label: "Method", content: null },
      { label: "Observations", content: null },
      { label: "Actual results", content: null },
      { label: "Limitations", content: "This is an unfinished physical capstone. No results exist on this page, and none are implied." },
      { label: "Next steps", content: null },
    ],
  },
  {
    slug: "food-shelf-life-estimation",
    name: "Food Shelf-Life Estimation",
    tagline: "A multimodal sensing chamber for food deterioration — ISEF concept",
    maturity: "Concept",
    status: "Concept only",
    theme: T("#0F1710", "#EAF2E8", "#D7FF47", "#FF713C", "#0F1710", "dark"),
    images: [],
    fields: [
      { label: "Research question", content: "Can several sensing modes inside one chamber be combined to estimate how far food has deteriorated? (Paraphrased from the concept description; confirm against the ISEF document.)" },
      { label: "Rationale", content: null },
      { label: "Scientific background", content: null },
      { label: "Design", content: "A multimodal sensing chamber with a food-deterioration estimation model. Sensors and modelling approach are not yet documented here." },
      { label: "Materials", content: null },
      { label: "Method", content: null },
      { label: "Observations", content: null },
      { label: "Actual results", content: null },
      { label: "Limitations", content: "Concept only. It is not a product and no experiment has been presented." },
      { label: "Next steps", content: null },
    ],
  },
  {
    slug: "titanic-methodology",
    name: "Leakage-free Titanic study",
    tagline: "A completed methodology experiment in machine learning",
    maturity: "Completed experiment",
    status: "Completed",
    theme: T("#0C1620", "#EAF0F5", "#E6C79C", "#F04436", "#0C1620", "dark"),
    projectSlug: "titanic-survival-prediction",
    images: ["titanicModels", "titanicConfusion"],
    fields: [
      { label: "Research question", content: "How well can passenger survival be predicted when every preprocessing step is fitted inside cross-validation so nothing leaks from validation into training?" },
      { label: "Rationale", content: "Titanic is small, so leakage can inflate scores easily. The project treats correct methodology as the result." },
      { label: "Scientific background", content: "Binary classification on 891 labelled passengers (38.38% survived) with 10 raw features; the metric is accuracy." },
      { label: "Design", content: "Data-quality audit → feature engineering → leakage-safe preprocessing → 5-fold stratified CV → benchmarking → tuning → out-of-fold error analysis → final prediction." },
      { label: "Materials", content: ["Kaggle Titanic train and test sets (891 and 418 rows)", "scikit-learn pipelines and ColumnTransformer", "Jupyter notebooks"] },
      { label: "Method", content: "Imputers, encoders and ticket-group counts are fitted per fold; the test set is touched once. Six pipelines are compared; PassengerId is verified as non-informative by permutation importance." },
      { label: "Observations", content: "Missingness differs sharply by column (cabin 77.10%, age 19.87%), and survival varies strongly by title, family size and cabin deck." },
      { label: "Actual results", content: "Untuned Gradient Boosting: cross-validated accuracy 0.8406, standard deviation 0.0139 (README model table)." },
      { label: "Limitations", content: "One historical dataset; the tuned final score and hidden-label leaderboard accuracy are not quoted here." },
      { label: "Next steps", content: null },
    ],
  },
];
