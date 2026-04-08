export class SmartAnnuityPlusProperties {
  product_code = "2W";
  minAgeOfAnnuitantForDeferred = 45;
  maxAgeOfAnnuitantForDeferred = 75;
  minAgeOfAnnuitantForImmediate = 30;
  maxAgeOfAnnuitantForImmediate = 95;

  annuityAmt = 5000000;
  vestingAmount = 80000;
  additionalAmount = 0;
  riderPremiumRate = 349;
  AdvanceAnnuityFactor = 0.0925;
  serviceTax = 0.0363;
  sourceOfBusinessList = [
    "New Proposal",
    "OMO",
    "QROPS",
    "SBILife product Conversion",
  ];

  channelDetailsList = [
    "Individual Agents",
    "Corporate Agents",
    "Broker",
    "Direct Marketing",
    "Online Channel",
    "Insurance Marketing Firms(IMF)",
    "Web Aggregators",
  ];

  modeOfAnnuityPayoutsList = ["Monthly", "Quarterly", "Half Yearly", "Yearly"];

  annuityOptionList1 = ["Deferred Life Annuity with Return of Purchase Price"];

  annuityOptionList2 = [
    "Deferred Life and Last Survivor annuity with Refund of Purchase Price",
  ];

  annuityOptionList3 = [
    "Life Annuity",
    "Life Annuity with Return of Purchase Price",
    "Life Annuity with Return of Balance Purchase Price",
    "Life Annuity with Annual Simple Increase of 3%",
    "Life Annuity with Annual Simple Increase of 5%",
    "Life Annuity with certain period of 10 years",
    "Life Annuity with certain period of 20 years",
    "Life Annuity with Annual Compound Increase of 3%",
    "Life Annuity with Annual Compound Increase of 5%",
  ];

  annuityOptionList4 = [
    "Life and Last Survivor - 100% Annuity",
    "Life and Last Survivor - 100% Annuity with Return of Purchase Price",
  ];

  annuityOptionList5 = [
    "Life Annuity",
    "Life Annuity with Return of Purchase Price",
  ];

  optForList = ["Annuity Payout Amount", "Premium Amount"];
}
