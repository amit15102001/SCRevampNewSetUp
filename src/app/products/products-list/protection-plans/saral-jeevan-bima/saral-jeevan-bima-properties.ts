export class SaralJeevanBimaProperties {
  product_code = "2Q";
  product_uin = "UIN:111N128V02";
  product_cateogory = "INDIVIDUAL PLAN";
  product_type = "TRADITION";
  product_name = "Saral Jeevan Bima";
  proposer_Is_Same_As_Life_Assured = "Y";

  minAgeLimit = 18;
  maxAgeLimit = 65;

  minPolicyTermLimit = 5;
  maxPolicyTermLimit = 40;
  minPTForPpt5 = 10;
  minPTForPpt10 = 15;

  maxPremiumPaymentTermLimit = 35;
  gender = ["Male", "Female"];
  minLimitOfSumAssured: number = 500000;
  maxLimitOfSumAssured: number = 2500000;
  maturityAge = 70;
  SAMultiple = "50,000";

  premiumPaymentOptionList = ["Single", "Regular", "LPPT"];
  premiumFrequencyList = ["Yearly", "Half-Yearly", "Monthly"];
  premiumPaymentTermList = ["5", "10"];
}
