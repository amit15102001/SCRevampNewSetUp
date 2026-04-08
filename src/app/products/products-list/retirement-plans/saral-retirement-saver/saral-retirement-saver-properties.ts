export class SaralRetirementSaverProperties {
  product_Code = "1E";
  product_uin = "UIN:111N088V03";
  product_cateogory = "INDIVIDUAL PLAN";
  product_type = "TRADITION";
  product_name = "Saral Retirement Saver";

  gender = ["Male", "Female"];

  minPolicyTermLimit = 5;
  maxPolicyTermLimit = 40;
  minPtrTermLimit = 5;
  maxPtrTermLimit = 30;

  minAgeLimit = 18;
  maxAgeLimit = 60;
  singleMaxAge = 65;

  premiumFrequencyList = ["Yearly", "Half Yearly", "Monthly", "Single"];

  MaturityOption_list = [
    "Life Annuity",
    "Life Annuity with Return of Purchase Price",
    // "Lifetime Income",
    // "Lifetime Income with Capital Refund",
    // "Lifetime Income with Capital Refund in Parts",
    // "Lifetime Income with Balance Capital Refund",
    // "Lifetime Income with Annual Increase of 3%",
    // "Lifetime Income with Annual Increase of 5%",
    // "Lifetime Income with Certain Period of 5 Years",
    // "Lifetime Income with Certain Period of 10 Years",
    // "Lifetime Income with Certain Period of 15 Years",
    // "Lifetime Income with Certain Period of 20 Years",
    // "Life and Last Survivor - 50% Income",
    // "Life and Last Survivor - 100% Income",
    // "Life and Last Survivor with Capital Refund - 50% Income",
    // "Life and Last Survivor with Capital Refund - 100% Income",
    // "Income for a period with Balance Capital Refund for Period of 15 years",
  ];

  minPTRiderSumAssuredLimit = 25000;
  maxPTRiderSumAssuredLimit = 0;
  minSumAssuredLimit = 100000;
  maxSumAssuredLimit = 9900000;
}
