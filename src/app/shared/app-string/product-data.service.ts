import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class ProductDataService {
  constructor() {}

  // allProductList = [
  //   {
  //     productCategory: "Protection Plans",
  //     products: [
  //       {
  //         productName: "SBI Life-Smart Swadhan Supreme",
  //         uinNumber: "111N140V02",
  //         productCode: "3D",
  //         premiumCalcPath: "smartSwadhanSupreme",
  //         productDetailPath: "product-details/SmartSwadhanPlus.html",
  //         subInsurancePlanLocalWebPage:
  //           "../../assets/html/smart_swadhan_plus.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-swadhan-supreme-brochure",
  //         value: "Unit_SwdhnPlus",
  //         disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "SBI Life - Smart Swadhan Supreme gives you a return of premium, ensuring the protection of your loved ones and the security of your invested money. With this assurance, you can have peace of mind, knowing that your loved ones are protected with a built-in promise for a better future.",
  //         videoLinkUrl: "https://www.youtube.com/embed/F_gn_g1hNns",
  //         // videoLinkUrl: "http://sbi.life/sMsDVid"
  //         imgsrc: "../../assets/Images/3D.png",
  //         keyPoints: `<ul><li>Protection at reasonable cost</li><li>Refund of premiums</li></ul>`,
  //       },
  //       {
  //         productName: "SBI Life-Saral Swadhan Supreme",
  //         uinNumber: "111N139V02",
  //         productCode: "3F",
  //         premiumCalcPath: "saralSwadhanSupreme",
  //         productDetailPath: "product-details/SaralSwadhanPlus.html",
  //         subInsurancePlanLocalWebPage:
  //           "../../assets/html/saral_swadhan_plus.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/saral-swadhan-supreme-brochure",
  //         disclaimer:
  //           "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //         value: "Unit_SarlSwdn",
  //         description:
  //           "Now secure your family's future and financial well-being with SBI Life - Saral Swadhan Supreme and get return of total premium paid at the end of policy term, upon survival, that will not only safeguard your loved ones but also creates a financial safety net that circles back to you.",
  //         imgsrc: "../../assets/Images/1J.png",
  //         keyPoints: `<ul><li>Life cover throughout the policy term</li><li>Fixed maturity benefit</li></ul>`,
  //       },
  //       // {
  //       //   productName: "SBI Life - Arogya Shield",
  //       //   uinNumber: "SBIHLIP22158V012122",
  //       //   productCode: "2T",
  //       //   premiumCalcPath: "",
  //       //   productDetailPath: "product-details/saral-jeevan-bima.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/saral_jeevan_bima.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/arogya-shield-product-brochure",
  //       //   value: "",
  //       //   disclaimer:
  //       //     "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //       //   description:
  //       //     "Secure both Health & Life with Arogya Shield –a health plus life combi product that offers you a comprehensive health cover for medical emergencies and an assured life cover to secure your loved ones.",
  //       // },
  //       {
  //         productName: "SBI Life - Saral Jeevan Bima",
  //         uinNumber: "111N128V02",
  //         productCode: "2Q",
  //         premiumCalcPath: "saralJeevanBima",
  //         productDetailPath: "product-details/saral-jeevan-bima.html",
  //         subInsurancePlanLocalWebPage:
  //           "../../assets/html/saral_jeevan_bima.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/saral-jeevan-bima-brochure",
  //         value: "",
  //         disclaimer:
  //           "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //         description:
  //           "Now get Protection and security for your family with a standard term plan at an affordable cost. With SBI Life - Saral Jeevan Bima a pure term plan ensure that your family is financially protected in case of any unforeseen circumstances.",
  //         imgsrc: "../../assets/Images/2Q.png",
  //         keyPoints: `<ul><li>Standard Term plan – with Simple terms & conditions</li><li>Multiple premium payment options</li></ul>`,
  //       },
  //       // {
  //       //   productName: 'Poorna Suraksha',
  //       //   uinNumber: '111N110V03',
  //       //   productCode: '2F',
  //       //   premiumCalcPath: "../../tools-and-calculators/PremiumCalculator/ProtectionPlans/PoornaSuraksha/PoornaSuraksha.html",
  //       //   imgsrc: '../../assets/Images/2F.png',
  //       //   keyPoints: `<ul><li>Term Insurance Plan with Increasing Critical Illness Cover</li><li>Premium waiver benefit on diagnosis of Critical Illness</li></ul>`
  //       // },
  //       // {
  //       //   productName: 'Corona Rakshak Policy',
  //       //   uinNumber: '111N111V01',
  //       //   productCode: '2L',
  //       //   premiumCalcPath: "../../tools-and-calculators/PremiumCalculator/ProtectionPlans/CoronaRakshakPolicy/CoronaRakshakPolicy.html",
  //       //   imgsrc: '../../assets/Images/2L.png',
  //       //   keyPoints: `<ul><li>Simplified issuance with no medical examination.</li><li>Easy payout</li></ul>`
  //       // },
  //       {
  //         productName: "SBI Life - Smart Shield",
  //         uinNumber: "111N067V08",
  //         productCode: "45",
  //         premiumCalcPath: "smartShield",
  //         productDetailPath: "product-details/SmartShield.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/smart_shield.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-shield-brochure",
  //         value: "Unit_pl2",
  //         disclaimer:
  //           "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale. For more details on riders, terms and conditions, please read rider brochure.",
  //         description:
  //           "Now give them adequate protection to meet their financial needs. Apply for SBI Life – Smart Shield, a pure term plan, and get peace of mind, knowing that your family is financially secured.",
  //         imgsrc: "../../assets/Images/45.png",
  //         keyPoints: `<ul><li>Plan options to provide relief from liabilities</li><li>Three rider options</li></ul>`,
  //       },

  //       // {
  //       //   productName: "SBI Life - Sampoorn Cancer Suraksha",
  //       //   uinNumber: "111N109V03",
  //       //   productCode: "2E",
  //       //   premiumCalcPath: "sampoornCancerSuraksha",
  //       //   productDetailPath: "product-details/sampoornacancersuraksha.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/sampoorn_cancer_suraksha.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/Sampoorn-Cancer-Suraksha-brochure",
  //       //   value: "Unit_pl4",
  //       //   disclaimer:
  //       //     "For details regarding the coverage, definitions, exclusions, waiting period, risk factors, terms and conditions please read the sales brochure carefully before concluding a sale. ",
  //       //   description:
  //       //     "Avail the comprehensive benefits of SBI Life - Sampoorn Cancer Suraksha and prepare yourself financially to defeat Cancer. Buy online & get 5% discount on premium.",
  //       //   imgsrc: "../../assets/Images/2E.png",
  //       //   keyPoints: `<ul><li>Easy Payout on diagnosis</li><li>Option to avail Monthly Income Benefit</li></ul>`,
  //       // },

  //       {
  //         productName: "SBI Life - eShield Next",
  //         uinNumber: "111N132V02",
  //         productCode: "2N",
  //         premiumCalcPath: "eShieldNext",
  //         productDetailPath: "product-details/e_shield_next.html",
  //         subInsurancePlanLocalWebPage: "",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/eshield-next-brochure",
  //         value: "",
  //         disclaimer:
  //           "With SBI Life- eShield Next, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
  //         description:
  //           "With SBI Life- eShield Next, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
  //         imgsrc: "../../assets/Images/2N.png",
  //         keyPoints: `<ul><li>Three Plan Option and two rider option</li><li>Better Half Benefit Option & Death Benefit Payment Mode</li></ul>`,
  //       },
  //       {
  //         productName: "SBI Life - Smart Shield Premier",
  //         uinNumber: "111N145V01",
  //         productCode: "3K",
  //         premiumCalcPath: "smartShieldPremier",
  //         productDetailPath: "product-details/e_shield_next.html",
  //         subInsurancePlanLocalWebPage: "",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-shield-premier-brochure",
  //         value: "",
  //         disclaimer:
  //           "With SBI Life- Smart Shield Premier, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
  //         description:
  //           "With SBI Life- Smart Shield Premier, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
  //         imgsrc: "../../assets/Images/2N.png",
  //         keyPoints: `<ul><li>Three Plan Option and two rider option</li><li>Better Half Benefit Option & Death Benefit Payment Mode</li></ul>`,
  //       },
  //       {
  //         productName: "SBI Life - Smart Shield Plus",
  //         uinNumber: "111N150V01",
  //         productCode: "4C",
  //         premiumCalcPath: "smartShieldPlus",
  //         productDetailPath: "product-details/smart_shield_plus.html",
  //         subInsurancePlanLocalWebPage: "",
  //         brochureDownloadLink: "https://www.sbilife.co.in/smart-shield-plus",
  //         value: "",
  //         disclaimer:
  //           "With SBI Life- Smart Shield Plus, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
  //         description:
  //           "With SBI Life- Smart Shield Plus, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
  //         imgsrc: "../../assets/Images/2N.png",
  //         keyPoints: `<ul><li>Three Plan Option and two rider option</li><li>Better Half Benefit Option & Death Benefit Payment Mode</li></ul>`,
  //       },
  //       {
  //         productName: "SBI Life - Smart Swadhan Neo",
  //         uinNumber: "111N148V01",
  //         productCode: "3W",
  //         premiumCalcPath: "smartSwadhanNeo",
  //         productDetailPath: "product-details/SmartSwadhanPlus.html",
  //         subInsurancePlanLocalWebPage:
  //           "../../assets/html/smart_swadhan_plus.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-swadhan-plus-brochure",
  //         value: "Unit_SwdhnPlus",
  //         disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "Now get protection at a nominal cost, with the added benefit of getting your premiums back. With SBI Life –  Smart Swadhan Neo, get guaranteed return of premiums and assurance of protecting your family in case of in-force policies.",
  //         videoLinkUrl: "https://www.youtube.com/embed/F_gn_g1hNns",
  //         // videoLinkUrl: "http://sbi.life/sMsDVid"
  //         imgsrc: "../../assets/Images/1Z.png",
  //         keyPoints: `<ul><li>Protection at reasonable cost</li><li>Refund of premiums</li></ul>`,
  //       },
  //     ],
  //   },

  //   {
  //     productCategory: "Wealth Creation Plans",
  //     products: [
  //       {
  //         productName: "SBI Life - Smart Elite Plus",
  //         uinNumber: "111L146V01",
  //         productCode: "3S",
  //         premiumCalcPath: "smartElitePlus",
  //         productDetailPath: "product-details/SmartElite.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/smart_elite.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-elite-plus-brochure",
  //         value: "unit_2",
  //         disclaimer: `Various charges such as ‘Premium Allocation Charges’, ‘Policy Administration Charges’, ‘Fund Management Charges’ etc are deducted. For the complete list of charges and their workings, please refer the Sales Brochure.
  //                   All the charges except Premium Allocation Charges and Mortality Charges are subject to revision with prior approval of IRDAI.
  //                   **Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns.Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.
  //                   Unit Linked Life Insurance Products are different from the traditional insurance products and are subject to market risks. The premium paid in Unit Linked Insurance policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the insured / policyholder is responsible for his/her decisions.
  //                   SBI Life Insurance Company is only the name of the Insurance Company and SBI Life – Smart Elite Plus is only the name of the unit linked life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risks and the applicable charges, from your insurance agent or the intermediary or policy document.
  //                   The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns. Past performance of the Fund Options is not indicative of future performance.
  //                   All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.
  //                   For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "Exclusively crafted for HNIs (High Net-worth Individuals), SBI Life – Smart Elite Plus allows you to maximize your savings through market-linked returns and features that empower you with greater control in managing your portfolio.",
  //         imgsrc: "../../assets/Images/53.png",
  //         keyPoints: `<ul><li>Wide range of funds</li><li>2 plan options to choose from</li></ul>`,
  //       },
  //       // {
  //       //   productName: "SBI Life - Smart Power Insurance",
  //       //   uinNumber: "111L090V02",
  //       //   productCode: "1C",
  //       //   premiumCalcPath: "smartPowerInsurance",
  //       //   productDetailPath: "product-details/SmartPowerInsurance.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/smart_power_insurance.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-power-insurance-brochure",
  //       //   value: "Unit_5",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //       //             Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder is responsible for his/her decisions.

  //       //             SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Smart Power Insurance  is only the name of the unit linked Life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer.

  //       //             The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns. Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "With SBI Life – Smart Power Insurance, begin your wealth creation journey with the help of reasonable premiums. Also obtain returns in tune with the current investment scenario.",
  //       //   imgsrc: "../../assets/Images/1C.png",
  //       //   keyPoints: `<ul><li>Two plan options</li><li>Unique ‘Trigger Fund Option’</li></ul>`,
  //       // },
  //       // {
  //       //   productName: "SBI Life - Smart Elite",
  //       //   uinNumber: "111L072V04",
  //       //   productCode: "53",
  //       //   premiumCalcPath: "smartElite",
  //       //   productDetailPath: "product-details/SmartElite.html",
  //       //   subInsurancePlanLocalWebPage: "../../assets/html/smart_elite.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-elite-brochure",
  //       //   value: "unit_2",
  //       //   disclaimer: `Various charges such as ‘Premium Allocation Charges’, ‘Policy Administration Charges’, ‘Fund Management Charges’ etc are deducted. For the complete list of charges and their workings, please refer the Sales Brochure.
  //       //             All the charges except Premium Allocation Charges and Mortality Charges are subject to revision with prior approval of IRDAI.

  //       //             **Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns.Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //       //             Unit Linked Life Insurance Products are different from the traditional insurance products and are subject to market risks. The premium paid in Unit Linked Insurance policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the insured / policyholder is responsible for his/her decisions.

  //       //             SBI Life Insurance Company is only the name of the Insurance Company and SBI Life – Smart Elite is only the name of the unit linked life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risks and the applicable charges, from your insurance agent or the intermediary or policy document.

  //       //             The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns. Past performance of the Fund Options is not indicative of future performance.

  //       //             All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "Exclusively crafted for HNIs (High Net-worth Individuals), SBI Life – Smart Elite allows you to maximize your savings through market-linked returns and features that empower you with greater control in managing your portfolio.",
  //       //   imgsrc: "../../assets/Images/53.png",
  //       //   keyPoints: `<ul><li>Wide range of funds</li><li>2 plan options to choose from</li></ul>`,
  //       // },
  //       // {
  //       //   productName: "SBI Life - Smart Wealth Assure",
  //       //   uinNumber: "111L077V03",
  //       //   productCode: "55",
  //       //   premiumCalcPath: "smartWealthAssure",
  //       //   productDetailPath: "product-details/smartwealthassure.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/smart_wealth_assure.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-wealth-assure-brochure",
  //       //   value: "Unit_3",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //       //             Unit Linked Life Insurance products are different from the traditional products and are subject to risk factors . The premium paid in Unit Linked policies are subject to market risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder/ insured is responsible for his/her decisions.

  //       //             SBI Life Insurance Co. Ltd. is the name of the insurance company and SBI Life – Smart Wealth Assure is only the name of the unit linked life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and the applicable charges, from your Insurance Advisor or the intermediary or the policy document from the insurer.

  //       //             The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns. Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "SBI Life – Smart Wealth Assure, helps you enjoy market-linked returns along with insurance coverage, with only a one-time premium.",
  //       //   imgsrc: "../../assets/Images/55.png",
  //       //   keyPoints: `<ul><li>Single premium</li><li>Market-linked returns</li></ul>`,
  //       // },
  //       // {
  //       //   productName: "SBI Life - Smart InsureWealth Plus",
  //       //   uinNumber: "111L125V02",
  //       //   productCode: "2J",
  //       //   premiumCalcPath: "smartInsureWealthPlus",
  //       //   productDetailPath: "product-details/smartinsurewealthplus.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/smart_insure_wealth_plus.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-insurewealth-plus--brochure",
  //       //   value: "unit_8",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //       //             Various charges such as ‘Premium Allocation Charges’, ‘Fund Management Charges’ etc. are deducted. For the complete list of charges and their workings, please refer the Sales Brochure.

  //       //             Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder/insured is responsible for his/her decisions. SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Smart InsureWealth Plus is only the name of the unit linked Life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns. Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "SBI Life – Smart InsureWealth Plus plan gives you life insurance coverage along with disciplined savings, and wealth creation with the flexibility of Systematic Monthly Withdrawal. Choose between 3 investment strategies and 9 diverse funds under the Smart Choice Strategy.",
  //       //   imgsrc: "../../assets/Images/2J.png",
  //       //   keyPoints: `<ul><li>Easy Monthly Insurance</li><li>Choice of 8 different funds</li></ul>`,
  //       // },
  //       // {
  //       //   productName: "SBI Life - Saral InsureWealth Plus",
  //       //   uinNumber: "111L124V02",
  //       //   productCode: "2H",
  //       //   premiumCalcPath: "saralInsureWealthPlus",
  //       //   productDetailPath: "product-details/saralinsurewealthplus.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/saral_insure_wealth_plus.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/saral-insurewealth-plus-brochure",
  //       //   value: "unit_7",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //       //             Various charges such as ‘Premium Allocation Charges’, ‘Fund Management Charges’ etc. are deducted. For the complete list of charges and their workings, please refer the Sales Brochure.
  //       //             Unit Linked Life Insurance products are different from the traditional products and are subject to market risks.

  //       //             The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder/insured is responsible for his/her decisions.

  //       //             SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life - Saral InsureWealth Plus is only the name of the unit linked Life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns.

  //       //             Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.

  //       //             Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer.

  //       //             The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "Invest in a ULIP Plan that offers flexibility along with Systematic Monthly Withdrawal.Is your chosen ULIP helping you reap the most out of your investment strategy? The SBI Life - Saral InsureWealth Plus plan offers you so much more",
  //       //   imgsrc: "../../assets/Images/2H.png",
  //       //   keyPoints: `<ul><li>Easy Monthly Insurances</li><li>Choice of 3 investment strategies</li></ul>`,
  //       // },
  //       // {
  //       //   productName: "SBI Life - eWealth",
  //       //   uinNumber: "111L100V03",
  //       //   productCode: "1Q",
  //       //   premiumCalcPath: "",
  //       //   productDetailPath: "product-details/eWealth.html",
  //       //   subInsurancePlanLocalWebPage: "",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/ewealth-insurance-brochure",
  //       //   value: "",
  //       //   disclaimer: "",
  //       //   description:
  //       //     "You can now enjoy the benefits of ULIPs with a simplified, 3-step online buying process. SBI Life - eWealth Insurance, helps you grow your wealth. Avail twin benefits of market linked returns on your invested money and the security of life cover.",
  //       // },
  //       {
  //         productName: "SBI Life - Smart Privilege Plus",
  //         uinNumber: "111L143V01",
  //         productCode: "3N",
  //         premiumCalcPath: "smartPrivilegePlus",
  //         productDetailPath: "product-details/smartprivilege.html",
  //         subInsurancePlanLocalWebPage:
  //           "../../assets/html/smart_privilege.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-privilege-plus-brochure",
  //         value: "unit_6",
  //         disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.


  //                   Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder is responsible for his/her decisions.SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Smart Privilege plus is only the name of the unit linked life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns.
                    
                    
  //                   Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns.
                    
                    
  //                   Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.
                    
                    
  //                   For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "Presenting SBI Life – Smart Privilege Plus for UHNIs like you, grow your wealth by choosing from among 12 funds with unlimited free switches and redirections. Also, enjoy the benefit of insurance coverage as you multiply your investments.",
  //         imgsrc: "../../assets/Images/2B.png",
  //         keyPoints: `<ul><li>Specially crafted for UHNIs (Ultra High Net-worth Individuals)</li><li>Regular loyalty additions</li></ul>`,
  //       },
  //       {
  //         productName: "SBI Life - Smart Fortune Builder",
  //         uinNumber: "111L142V01",
  //         productCode: "3M",
  //         premiumCalcPath: "smartFortuneBuilder",
  //         productDetailPath: "product-details/smartFortuneBuilder.html",
  //         subInsurancePlanLocalWebPage:
  //           "../../assets/html/smart_wealth_builder.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-fortune-builder-brochure",
  //         value: "Unit_4",
  //         disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns.Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.


  //                   Unit Linked Life Insurance products are different from the traditional products and are subject to market risks.The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder/ insured is responsible for his/her decisions.
                    
                    
  //                   SBI Life Insurance Co. Ltd. is the name of the insurance company and SBI Life – Smart Fortune Builder is only the name of the unit linked life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and the applicable charges, from your Insurance Advisor or the intermediary or the policy document from the insurer.
                    
                    
  //                   The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns.Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.
                    
                    
  //                   For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "It’s time to start investing today to reap the benefits tomorrow. With SBI Life – Smart Fortune Builder, avail the benefit of enhanced investment opportunity by investing in one or many investment funds.",
  //         videoLinkUrl: "https://www.youtube.com/embed/nYG6DV6oKxA",
  //         imgsrc: "../../assets/Images/1K.png",
  //         keyPoints: `<ul><li>Guaranteed additions#</li><li>Enhanced investment options</li></ul>`,
  //         // videoLinkUrl: "http://sbi.life/nYG6DV6"
  //       },
  //     ],
  //   },
  //   {
  //     productCategory: "Savings Plans",
  //     products: [
  //       // {
  //       //   productName: "SBI Life - Smart Swadhan Neo",
  //       //   uinNumber: "111N148V01",
  //       //   productCode: "3W",
  //       //   premiumCalcPath: "smartSwadhanNeo",
  //       //   productDetailPath: "product-details/SmartSwadhanPlus.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/smart_swadhan_plus.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-swadhan-plus-brochure",
  //       //   value: "Unit_SwdhnPlus",
  //       //   disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "Now get protection at a nominal cost, with the added benefit of getting your premiums back. With SBI Life –  Smart Swadhan Neo, get guaranteed return of premiums and assurance of protecting your family in case of in-force policies.",
  //       //   videoLinkUrl: "https://www.youtube.com/embed/F_gn_g1hNns",
  //       //   // videoLinkUrl: "http://sbi.life/sMsDVid"
  //       //   imgsrc: "../../assets/Images/1Z.png",
  //       //   keyPoints: `<ul><li>Protection at reasonable cost</li><li>Refund of premiums</li></ul>`,
  //       // },
  //       {
  //         productName: "SBI Life - Smart Lifetime Saver",
  //         uinNumber: "111N136V02",
  //         productCode: "2Z",
  //         premiumCalcPath: "smartLifetimeSaver",
  //         productDetailPath: "product-details/SaralSwadhanPlus.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-lifetime-saver-brochure",
  //         disclaimer: `For more details on risk factors, terms and conditions please read sales brochure carefully before concluding a sale. For more details on Riders, terms and conditions please read rider brochure.`,
  //         value: "",
  //         description:
  //           "SBI Life - Smart Lifetime Saver is an Individual, Non-Linked, Participating (PAR), Whole Life Insurance Savings product. With this comprehensive plan, you get regular guaranteed and non-guaranteed survival income in the form of Cash Bonus, if declared, that helps plan your legacy while enjoying protection for lifetime. This accompanied with the flexibility to accrue or take income as and when due enables you to protect your family's financial future.",
  //       },

  //       // {
  //       //   productName: "SBI Life - Smart Future Choices",
  //       //   uinNumber: "111N127V01",
  //       //   productCode: "2M",
  //       //   premiumCalcPath: "smartFutureChoices",
  //       //   productDetailPath: "product-details/SmartFutureChoices.html",
  //       //   subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-future-choices-brochure",
  //       //   value: "TRAD_SmartFutureChoices",
  //       //   disclaimer: `**Benefits are for illustrative purposes & for healthy life. Please note that the above mentioned assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates may be assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance. For more information, please request for your policy specific benefit illustration.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "Now avail insurance coverage and kick-start your wealth creation journey through systematic savings. SBI Life – Smart Future Choices, a with-profit endowment assurance plan, provides insurance cover, savings and income under a single plan.",
  //       //   imgsrc: "../../assets/Images/2M.png",
  //       //   keyPoints: `<ul><li>2 benefit options</li><li>Avail Cash Bonus or defer them</li></ul>`,
  //       // },
  //       {
  //         productName: "SBI Life - Smart Platina Assure",
  //         uinNumber: "111N126V08",
  //         productCode: "2K",
  //         premiumCalcPath: "smartPlatinaAssure",
  //         productDetailPath: "product-details/SmartPlatinaAssure.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-platina-brochure",
  //         value: "TRAD_SmartPlatinaAssure",
  //         disclaimer:
  //           "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //         description:
  //           "SBI Life - Smart Platina Assure, an individual, Non-linked, Non-participating, Life Insurance Savings Product which assures guaranteed returns with an advantage of paying premiums for a limited term.",
  //         videoLinkUrl: "https://www.youtube.com/embed/kfMZbwNb8So",
  //         imgsrc: "../../assets/Images/2K.png",
  //         keyPoints: `<ul><li>Premium payment for 6 or 7 years</li><li>Choice of monthly or yearly payments</li></ul>`,
  //       },

  //       {
  //         productName: "SBI Life - Smart Bachat Plus",
  //         uinNumber: "111N170V01",
  //         productCode: "4A",
  //         premiumCalcPath: "smartBachatPlus",
  //         productDetailPath: "product-details/SmartBachat.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/smart_bachat.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-bachat-brochure",
  //         value: "Unit_SmrtBcht",
  //         disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.

  //                   For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "Safeguard your family's future and meet your investment needs wisely with SBI Life – Smart Bachat Plus.",
  //         videoLinkUrl: "https://www.youtube.com/embed/3iy7Fv0gbC4",
  //         imgsrc: "../../assets/Images/2D.png",
  //         keyPoints: `<ul><li>Limited premium payment term</li><li>Two plan options</li></ul>`,
  //         // videoLinkUrl: "http://sbi.life/3iy7Fv0"
  //       },
  //       // {
  //       //   productName: "SBI Life - Smart Bachat",
  //       //   uinNumber: "111N108V03",
  //       //   productCode: "2D",
  //       //   premiumCalcPath: "smartBachat",
  //       //   productDetailPath: "product-details/SmartBachat.html",
  //       //   subInsurancePlanLocalWebPage: "../../assets/html/smart_bachat.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-bachat-brochure",
  //       //   value: "Unit_SmrtBcht",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "Safeguard your family's future and meet your investment needs wisely with SBI Life – Smart Bachat.",
  //       //   videoLinkUrl: "https://www.youtube.com/embed/3iy7Fv0gbC4",
  //       //   imgsrc: "../../assets/Images/2D.png",
  //       //   keyPoints: `<ul><li>Limited premium payment term</li><li>Two plan options</li></ul>`,
  //       //   // videoLinkUrl: "http://sbi.life/3iy7Fv0"
  //       // },
  //       // {
  //       //   productName: "SBI Life - Shubh Nivesh",
  //       //   uinNumber: "111N055V04",
  //       //   productCode: "35",
  //       //   premiumCalcPath: "shubhNivesh",
  //       //   productDetailPath: "product-details/ShubhNivesh.html",
  //       //   subInsurancePlanLocalWebPage: "../../assets/html/shubh_nivesh.html",
  //       //   brochureDownloadLink: "https://www.sbilife.co.in/shubh-nivesh",
  //       //   value: "Unit_SubhNvsh",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.
  //       //             For more details on riders, terms and conditions, please read rider brochure.`,
  //       //   description:
  //       //     "Now avail insurance coverage and kick-start your wealth creation journey through systematic savings. SBI Life – Shubh Nivesh, a with-profit endowment assurance plan, provides insurance cover, savings and income under a single plan.",
  //       //   videoLinkUrl: "https://www.youtube.com/embed/HRSHVHZBc5E",
  //       //   imgsrc: "../../assets/Images/35.png",
  //       //   keyPoints: `<ul><li>Add-on benefit of whole life insurance</li><li>Optional Benefit of Regular flow of income</li></ul>`,
  //       // },

  //       // {
  //       //   productName: "SBI Life - Smart Humsafar",
  //       //   uinNumber: "111N103V03",
  //       //   productCode: "1W",
  //       //   premiumCalcPath: "smartHumsafar",
  //       //   productDetailPath: "product-details/SmartHumsafar.html",
  //       //   subInsurancePlanLocalWebPage: "../../assets/html/smart_humsafar.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-humsafar-brochure",
  //       //   value: "Unit_SmrtHmsfr",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.

  //       //             For more details on riders, terms and conditions, please read rider brochure.`,
  //       //   description:
  //       //     "Achieve every dream with SBI Life - Smart Humsafar, a unique life insurance with saving plan. Avail of the twin benefits of savings and insurance cover under a single policy for both you and your spouse.",
  //       //   imgsrc: "../../assets/Images/1W.png",
  //       //   keyPoints: `<ul><li>Life insurance cover for spousest</li><li>Premium waiver benefit</li></ul>`,
  //       // },
  //       // {
  //       //   productName: "SBI Life - Smart Swadhan Plus",
  //       //   uinNumber: "111N104V03",
  //       //   productCode: "1Z",
  //       //   premiumCalcPath: "smartSwadhanPlus",
  //       //   productDetailPath: "product-details/SmartSwadhanPlus.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/smart_swadhan_plus.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-swadhan-plus-brochure",
  //       //   value: "Unit_SwdhnPlus",
  //       //   disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "Now get protection at a nominal cost, with the added benefit of getting your premiums back. With SBI Life – Smart Swadhan Plus, get guaranteed return of premiums and assurance of protecting your family in case of in-force policies.",
  //       //   videoLinkUrl: "https://www.youtube.com/embed/F_gn_g1hNns",
  //       //   // videoLinkUrl: "http://sbi.life/sMsDVid"
  //       //   imgsrc: "../../assets/Images/1Z.png",
  //       //   keyPoints: `<ul><li>Protection at reasonable cost</li><li>Refund of premiums</li></ul>`,
  //       // },
  //       {
  //         productName: "SBI Life - New Smart Samriddhi",
  //         uinNumber: "111N129V05",
  //         productCode: "2P",
  //         premiumCalcPath: "newSmartSamriddhi",
  //         productDetailPath: "product-details/SmartSamriddhi.html",
  //         subInsurancePlanLocalWebPage:
  //           "../../assets/html/new_smart_samriddhi.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/new-smart-samriddhi-brochure",
  //         value: "TRAD_NewSmartSamriddhi",
  //         disclaimer: `^The Guaranteed Additions (GA) would apply on the cumulative premiums paid, which is the sum of the premiums paid by the policyholder till date, excluding the applicable taxes, underwriting extra premiums and loading for the modal premium, if any, at the end of each policy year for in-force policies, at a simple rate.

  //                   It will be 5.5% for Annualized premium# less than Rs. 30,000 and 6.0% for Annualized premium# greater than or equal to Rs. 30,000.
                    
  //                   #Annualized Premium shall be the premium amount payable in a year, as chosen by the policyholder, excluding applicable taxes, underwriting extra premiums and loadings for modal premium, if any.
                    
  //                   For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "SBI Life – New Smart Samriddhi provides protection cover to your family in case of an unfortunate event and also rewards your saving habit with assured additions.",
  //         videoLinkUrl: "",
  //       },
  //       {
  //         productName: "SBI Life - Smart Platina Plus",
  //         uinNumber: "111N133V06",
  //         productCode: "2X",
  //         premiumCalcPath: "smartPlatinaPlus",
  //         productDetailPath: "smartPlatinaPlus",
  //         subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-platina-plus-brochure",
  //         value: "TRAD_SmartPlatinaPlus",
  //         disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "It's the little things in life that makes every moment more joyful. Have the assurance of that extra happiness and extra achievement with SBI Life - Smart Platina Plus which provides a regular guaranteed long term income so that you can go ahead and live a little more.",
  //         imgsrc: "../../assets/Images/2X.png",
  //         keyPoints: `<ul><li>Enjoy regular Guaranteed income during payout period</li><li>Flexibility to suit your life goals</li></ul>`,
  //       },
  //       // {
  //       //   productName: "SBI Life - Saral Swadhan+",
  //       //   uinNumber: "111N092V03",
  //       //   productCode: "1J",
  //       //   premiumCalcPath: "saralSwadhanPlus",
  //       //   productDetailPath: "product-details/SaralSwadhanPlus.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/saral_swadhan_plus.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/saral_swadhan_plus_bro_pdf",
  //       //   disclaimer:
  //       //     "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //       //   value: "Unit_SarlSwdn",
  //       //   description:
  //       //     "Now get a fixed life cover throughout the policy term along with a guaranteed maturity benefit with SBI Life - Saral Swadhan+",
  //       //   imgsrc: "../../assets/Images/1J.png",
  //       //   keyPoints: `<ul><li>Life cover throughout the policy term</li><li>Fixed maturity benefit</li></ul>`,
  //       // },
  //       {
  //         productName: "SBI Life - Smart Platina Supreme",
  //         uinNumber: "111N171V03",
  //         productCode: "3G",
  //         premiumCalcPath: "smartPlatinaSupreme",
  //         productDetailPath: "smartPlatinaSupreme",
  //         subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-platina-supreme-brochure",
  //         value: "TRAD_SmartPlatinaPlus",
  //         disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "It's the little things in life that makes every moment more joyful. Have the assurance of that extra happiness and extra achievement with SBI Life - Smart Platina Supreme which provides a regular guaranteed long term income so that you can go ahead and live a little more.",
  //         imgsrc: "../../assets/Images/2X.png",
  //         keyPoints: `<ul><li>Enjoy regular Guaranteed income during payout period</li><li>Flexibility to suit your life goals</li></ul>`,
  //       },
  //       {
  //         productName: "SBI Life - Smart Money Back Plus",
  //         uinNumber: "111N174V02",
  //         productCode: "4B",
  //         premiumCalcPath: "smartMoneyBackPlus",
  //         productDetailPath: "product-details/e_shield_next.html",
  //         subInsurancePlanLocalWebPage: "",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-Money-Back-Plus-brochure",
  //         value: "",
  //         disclaimer:
  //           "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //         description:
  //           "SBI Life – Smart Money Back Plus, a thoughtfully designed plan that ensures payouts at regular intervals, while also providing life insurance protection throughout the policy term. It's a seamless way to plan ahead and ensure you stay committed towards life’s key milestones with complete peace of mind.",
  //         imgsrc: "../../assets/Images/2N.png",
  //         keyPoints: `<ul><li>Three Plan Option and two rider option</li><li>Better Half Benefit Option & Death Benefit Payment Mode</li></ul>`,
  //       },
  //       {
  //         productName: "SBI Life - Smart Money Back Saver",
  //         uinNumber: "111N176V01",
  //         productCode: "4D",
  //         premiumCalcPath: "smartMoneyBackSaver",
  //         productDetailPath: "product-details/e_shield_next.html",
  //         subInsurancePlanLocalWebPage: "",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-Money-Back-Plus-brochure",
  //         value: "",
  //         disclaimer:
  //           "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //         description:
  //           "A Regular Premium product, where the premium payment term is same as policy term and offers periodic payouts at defined intervals while providing life insurance coverage throughout the policy term. It enables you to stay focused on your ambitions and empower your future with unwavering confidence.",
  //         imgsrc: "../../assets/Images/2N.png",
  //         keyPoints: `<ul><li>Three Plan Option and two rider option</li><li>Better Half Benefit Option & Death Benefit Payment Mode</li></ul>`,
  //       },
  //       {
  //         productName: "SBI Life - Smart Platina advantage",
  //         uinNumber: "111N175V01",
  //         productCode: "4E",
  //         premiumCalcPath: "smartPlatinaAdvantage",
  //         productDetailPath: "product-details/SmartPlatinaAssure.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-platina-brochure",
  //         value: "TRAD_SmartPlatinaAssure",
  //         disclaimer:
  //           "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //         description:
  //           "SBI Life - Smart Platina Advantage, an individual, Non-linked, Non-participating, Life Insurance Savings Product which assures guaranteed returns with an advantage of paying premiums for a limited term.",
  //         videoLinkUrl: "https://www.youtube.com/embed/kfMZbwNb8So",
  //         imgsrc: "../../assets/Images/2K.png",
  //         keyPoints: `<ul><li>Premium payment for 6 or 7 years</li><li>Choice of monthly or yearly payments</li></ul>`,
  //       },
  //     ],
  //   },
  //   {
  //     productCategory: "Child Plans",
  //     products: [
  //       // {
  //       //   productName: "SBI Life - Smart Champ Insurance",
  //       //   uinNumber: "111N098V03",
  //       //   productCode: "1P",
  //       //   premiumCalcPath: "smartChamp",
  //       //   productDetailPath: "product-details/smartchampinsurance.html",
  //       //   subInsurancePlanLocalWebPage: "../../assets/html/smart_champ.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-champ-insurance-brochure",
  //       //   value: "Unit_plan1",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary,
  //       //             depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.
  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "SBI Life - Smart Champ Insurance, a traditional participating child insurance plan, helps in securing your child's educational needs.",
  //       //   videoLinkUrl: "https://www.youtube.com/embed/xq1Hj9HF5K8",
  //       //   imgsrc: "../../assets/Images/1P.png",
  //       //   keyPoints: `<ul><li>Payouts based on your child's age</li><li>Premium waiver benefit</li></ul>`,
  //       //   // videoLinkUrl: "http://sbi.life/5mChmp"
  //       // },
  //       // {
  //       //   productName: "SBI Life - Smart Scholar",
  //       //   uinNumber: "111L073V04",
  //       //   productCode: "51",
  //       //   premiumCalcPath: "smartScholar",
  //       //   productDetailPath: "product-details/SmartScholar.html",
  //       //   subInsurancePlanLocalWebPage: "../../assets/html/smart_scholar.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-scholar-brochure",
  //       //   value: "Unit_plan2",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //       //             Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder/insured is responsible for his/her decisions.

  //       //             SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Smart Scholar is only the name of the unit linked Life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer.

  //       //             The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns. Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "Avail twin benefits of market-linked returns on your invested money and the security of life cover for your children with SBI Life - Smart Scholar.",
  //       //   imgsrc: "../../assets/Images/51.png",
  //       //   keyPoints: `<ul><li>Market-linked returns</li><li>Periodic loyalty additions</li></ul>`,
  //       // },
  //       {
  //         productName: "SBI Life - Smart Scholar Plus",
  //         uinNumber: "111L144V01",
  //         productCode: "3Q",
  //         premiumCalcPath: "smartScholarPlus",
  //         productDetailPath: "product-details/SmartScholar.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/smart_scholar.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-scholar-plus-brochure",
  //         value: "Unit_plan2",
  //         disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //                   Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder/insured is responsible for his/her decisions.
                    
  //                   SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Smart Scholar Plus is only the name of the unit linked Life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer.
                    
  //                   The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns. Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.
                    
  //                   For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "Avail twin benefits of market-linked returns on your invested money and the security of life cover for your children with SBI Life - Smart Scholar Plus.",
  //         imgsrc: "../../assets/Images/51.png",
  //         keyPoints: `<ul><li>Market-linked returns</li><li>Periodic loyalty additions</li></ul>`,
  //       },
  //       {
  //         productName: "SBI Life - Smart Platina Young Achiever",
  //         uinNumber: "111N173V02",
  //         productCode: "3Y",
  //         premiumCalcPath: "smartPlatinaYoungAchiever",
  //         productDetailPath: "product-details/smartPlatianYoumgaciever.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/smart_champ.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-champ-insurance-brochure",
  //         value: "Unit_plan1",
  //         disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary,
  //                   depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.
  //                   For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "SBI Life - Smart Platina Young Achiever, a traditional non-participating child insurance plan, helps in securing your child's educational needs.",
  //         videoLinkUrl: "https://www.youtube.com/embed/xq1Hj9HF5K8",
  //         imgsrc: "../../assets/Images/1P.png",
  //         keyPoints: `<ul><li>Payouts based on your child's age</li><li>Premium waiver benefit</li></ul>`,
  //         // videoLinkUrl: "http://sbi.life/5mChmp"
  //       },
  //       {
  //         productName: "SBI Life - Smart Future Star",
  //         uinNumber: "111N172V01",
  //         productCode: "3X",
  //         premiumCalcPath: "smartFutureStar",
  //         productDetailPath: "product-details/SmartFutureStar.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/smart_scholar.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-scholar-brochure",
  //         value: "Unit_plan2",
  //         disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges.
  //                   The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company.
  //                  These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.
  //                   For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "SBI Life - Smart Future Star, a traditional participating child insurance plan, helps in securing your child's educational needs.",
  //         imgsrc: "../../assets/Images/51.png",
  //         keyPoints: `<ul><li>Market-linked returns</li><li>Periodic loyalty additions</li></ul>`,
  //       },
  //       // {
  //       //   productName: "SBI Life - Smart Dream Builder",
  //       //   uinNumber: "111LXXXV01",
  //       //   productCode: "3Z",
  //       //   premiumCalcPath: "smartDreamBuilder",
  //       //   productDetailPath: "product-details/SmartDreamBuilder.html",
  //       //   subInsurancePlanLocalWebPage: "../../assets/html/smart_scholar.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-scholar-brochure",
  //       //   value: "Unit_plan2",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //       //             Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder/insured is responsible for his/her decisions.

  //       //             SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Smart Dream Builder is only the name of the unit linked Life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer.

  //       //             The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns. Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "Avail twin benefits of market-linked returns on your invested money and the security of life cover for your children with SBI Life - Smart Dream Builder.",
  //       //   imgsrc: "../../assets/Images/51.png",
  //       //   keyPoints: `<ul><li>Market-linked returns</li><li>Periodic loyalty additions</li></ul>`,
  //       // },
  //     ],
  //   },
  //   {
  //     productCategory: "Retirement Plans",
  //     products: [
  //       {
  //         productName: "SBI Life - Smart Annuity Income",
  //         uinNumber: "111N149V04",
  //         productCode: "3H",
  //         premiumCalcPath: "smartAnnuityIncome",
  //         productDetailPath: "product-details/AnnuityPlus.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/annuity_plus.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-annuity-income-brochure",
  //         value: "Unit_pln1",
  //         disclaimer: `Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life- Smart Annuity Income. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.`,
  //         description:
  //           "SBI Life – Smart Annuity Income, an Individual, Non-Linked, Non-Participating, General Annuity product. With payment of one-time premium, you receive fixed annuity payments throughout your life, irrespective of future market conditions safeguarding your financial future post retirement.The product will only be offered to the subscribers of the National Pension Scheme (NPS) regulated by the Pension Fund Regulatory and Development Authority (PFRDA).",
  //         imgsrc: "../../assets/Images/2W.png",
  //         keyPoints: `<ul><li>Freedom to choose from wide range of Annuity Options</li><li>Benefit of higher annuity payouts for large premium</li></ul>`,
  //       },
  //       {
  //         productName: "SBI Life - Retire Smart Plus",
  //         uinNumber: "111L135V02",
  //         productCode: "2Y",
  //         premiumCalcPath: "retireSmartPlus",
  //         productDetailPath: "product-details/saral-retirement-saver.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/saral_pension.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/retire-smart-plus-brochure",
  //         value: "Unit_pln3",
  //         disclaimer: `Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life-  Retire Smart Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.`,
  //         description:
  //           "Ensure that the financial stability you enjoy today to explore various aspects of life continues even after you retire with SBI Life- Retire Smart Plus. It enables you to build the corpus you need to live comfortably in the second innings of your life.",
  //         imgsrc: "../../assets/Images/2Y.png",
  //         keyPoints: `<ul><li>Safeguarding against market volatility through the 'Advantage Plan'</li><li>Minimum assured maturity amount</li></ul>`,
  //       },
  //       // {
  //       //   productName: "SBI Life - Saral Retirement Saver",
  //       //   uinNumber: "111N088V03",
  //       //   productCode: "1E",
  //       //   premiumCalcPath: "saralRetirementSaver",
  //       //   productDetailPath: "product-details/saral-retirement-saver.html",
  //       //   subInsurancePlanLocalWebPage: "../../assets/html/saral_pension.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/saral-retirement-saver-brochure",
  //       //   value: "Unit_pln3",
  //       //   disclaimer: `Total premiums received means total of all premiums received excluding any extra premium, any rider premium and applicable taxes.
  //       //             **Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.
  //       //             For more details on riders, terms and conditions, please read rider brochure.`,
  //       //   description:
  //       //     "Save enough to secure the golden years of your life. Make sure your future is as comfortable as your present with the SBI Life - Saral Retirement Saver. Through regular bonuses, you can now meet your post-retirement financial needs conveniently..",
  //       //   imgsrc: "../../assets/Images/1E.png",
  //       //   keyPoints: `<ul><li>Build retirement corpus</li><li>Regular simple reversionary bonuses</li></ul>`,
  //       // },
  //       // {
  //       //   productName: "SBI Life - Retire Smart",
  //       //   uinNumber: "111L094V03",
  //       //   productCode: "1H",
  //       //   premiumCalcPath: "retireSmart",
  //       //   productDetailPath: "product-details/RetireSmart.html",
  //       //   subInsurancePlanLocalWebPage: "../../assets/html/retire_smart.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/retire-smart-brochure",
  //       //   value: "Unit_pln2",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //       //             Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder is responsible for his/her decisions.

  //       //             SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Retire Smart  is the name of the unit linked Life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer.

  //       //             The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns.

  //       //             Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   description:
  //       //     "Enjoy an assured maturity benefit that secures your investment from market volatility, with SBI Life – Retire Smart. Secure your future by creating a retirement corpus with systematic investments during your earning years.",
  //       //   videoLinkUrl: "https://www.youtube.com/embed/EFRHpX24wM0",
  //       //   imgsrc: "../../assets/Images/1H.png",
  //       //   keyPoints: `<ul><li>Safeguarding against market volatility through the 'Advantage Plan'</li><li>Minimum assured maturity amount</li></ul>`,
  //       // },
  //       {
  //         productName: "SBI Life - Smart Annuity Plus",
  //         uinNumber: "111N134V10",
  //         productCode: "2W",
  //         premiumCalcPath: "smartAnnuityPlus",
  //         productDetailPath: "product-details/AnnuityPlus.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/annuity_plus.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-annuity-plus-brochure",
  //         value: "Unit_pln1",
  //         disclaimer: `Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life- Smart Annuity Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.`,
  //         description:
  //           "Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life- Smart Annuity Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.",
  //         imgsrc: "../../assets/Images/2W.png",
  //         keyPoints: `<ul><li>Freedom to choose from wide range of Annuity Options</li><li>Benefit of higher annuity payouts for large premium</li></ul>`,
  //       },
  //       {
  //         productName: "SBI Life - Saral Pension",
  //         uinNumber: "111N130V03",
  //         productCode: "2R",
  //         premiumCalcPath: "saralPension",
  //         productDetailPath: "product-details/saralpension.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/annuity_plus.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/saral-pension-brochure",
  //         value: "Unit_pln1",
  //         disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         description:
  //           "Save enough to secure the golden years of your life. Make sure your future is as comfortable as your present with the SBI Life – Saral Pension. Through regular bonuses, you can now meet your post-retirement financial needs conveniently.",
  //         // isOnlineProduct: true,
  //         imgsrc: "../../assets/Images/2R.png",
  //         keyPoints: `<ul><li>Build retirement corpus</li><li>Regular simple reversionary bonusess</li></ul>`,
  //         // buyNowLink: 'https://epolicy.sbilife.co.in/AnnuityPlus/UI/PremiumCalculation.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp'
  //       },
  //       // {
  //       //   productName: "SBI Life - Smart Money Back Plus",
  //       //   uinNumber: "111N174V01",
  //       //   productCode: "4B",
  //       //   premiumCalcPath: "smartMoneyBackPlus",
  //       //   productDetailPath: "product-details/e_shield_next.html",
  //       //   subInsurancePlanLocalWebPage: "",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-Money-Back-Plus-brochure",
  //       //   value: "",
  //       //   disclaimer:
  //       //     "With SBI Life- Smart Money Back Plus, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
  //       //   description:
  //       //     "With SBI Life- Smart Money Back Plus, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
  //       //   imgsrc: "../../assets/Images/2N.png",
  //       //   keyPoints: `<ul><li>Three Plan Option and two rider option</li><li>Better Half Benefit Option & Death Benefit Payment Mode</li></ul>`,
  //       // },
  //     ],
  //   },
  //   // {
  //   //   productCategory: "Money Back Plans",
  //   //   products: [
  //   //     {
  //   //       productName: "SBI Life - Smart Money Back Gold",
  //   //       uinNumber: "111N096V03",
  //   //       productCode: "1N",
  //   //       premiumCalcPath: "moneybackGold",
  //   //       productDetailPath: "product-details/SmartMoneyBackGold.html",
  //   //       subInsurancePlanLocalWebPage:
  //   //         "../../assets/html/smart_money_back_gold.html",
  //   //       brochureDownloadLink:
  //   //         "https://www.sbilife.co.in/smart-money-back-gold-brochure",
  //   //       value: "Unit_mnyBckGld",
  //   //       description:
  //   //         "Invest in SBI Life – Smart Money Back Gold insurance plan, and avail twin benefits of life cover as well as periodic income to meet your financial requirements at crucial points in life.",
  //   //       videoLinkUrl: "https://www.youtube.com/embed/FMfGfmM7wJk",
  //   //       disclaimer:
  //   //         "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //   //       imgsrc: "../../assets/Images/1N.png",
  //   //       keyPoints: `<ul><li>Three money back plan options</li><li>Total survival benefits of 110% of sum assured</li></ul>`,
  //   //     },
  //   //     {
  //   //       productName: "SBI Life - Smart Money Planner",
  //   //       uinNumber: "111N101V03",
  //   //       productCode: "1R",
  //   //       premiumCalcPath: "smartMoneyPlanner",
  //   //       productDetailPath: "product-details/SmartMoneyPlanner.html",
  //   //       subInsurancePlanLocalWebPage:
  //   //         "../../assets/html/smart_money_planner.html",
  //   //       brochureDownloadLink:
  //   //         "https://www.sbilife.co.in/smart-money-planner-brochure",
  //   //       value: "Unit_MnyPlnnr",
  //   //       disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.

  //   //                 For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //   //       description:
  //   //         "Now you can avail dual benefits of regular income and security for your family under the same plan with SBI Life - Smart Money Planner.",
  //   //       imgsrc: "../../assets/Images/1R.png",
  //   //       keyPoints: `<ul><li>Life cover throughout the policy term</li><li>Regular income during benefit payment period</li></ul>`,
  //   //     },
  //   //     {
  //   //       productName: "SBI Life - Smart Income Protect",
  //   //       uinNumber: "111N085V04",
  //   //       productCode: "1B",
  //   //       premiumCalcPath: "incomeProtect",
  //   //       productDetailPath: "product-details/SmartIncomeProtect.html",
  //   //       subInsurancePlanLocalWebPage:
  //   //         "../../assets/html/smart_income_protect.html",
  //   //       brochureDownloadLink:
  //   //         "https://www.sbilife.co.in/smart-income-protect-brochure",
  //   //       value: "Unit_IncmPrtct",
  //   //       disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.

  //   //                 For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.
  //   //                 For more details on riders, terms and conditions, please read rider brochure.`,
  //   //       description:
  //   //         "SBI Life - Smart Income Protect, a traditional participating savings plan, offers dual benefits of life cover and regular cash inflow over a period of 15 years.",
  //   //       imgsrc: "../../assets/Images/1B.png",
  //   //       keyPoints: `<ul><li>Regular annual income</li><li>Regular simple reversionary bonuses</li></ul>`,
  //   //     },
  //   //   ],
  //   // },
  //   {
  //     productCategory: "Group Loan Protection Plans",
  //     products: [
  //       {
  //         productName: "SBI Life - RiNn Raksha",
  //         uinNumber: "111N078V03",
  //         productCode: "70",
  //         premiumCalcPath: "rinnRaksha",
  //         productDetailPath: "product-details/rinnraksha(single).html",
  //         subInsurancePlanLocalWebPage: "assets/html/rinnraksha.html",
  //         brochureDownloadLink: "https://www.sbilife.co.in/rinrakshabro",
  //         value: "Unit_RinnRkshaSngl",
  //         disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale`,
  //         description:
  //           "Put your worries to rest with SBI Life – RiNn Raksha. This plan covers your debt and pays off your financing institution in case any eventuality.",
  //         imgsrc: "../../assets/Images/70.png",
  //         keyPoints: `<ul><li>Comprehensive life insurance coverage for your loan</li><li>Choice of loan cover term</li></ul>`,
  //       },
  //       //  {
  //       //   productName: "SBI Life -New RiNn Raksha",
  //       //   uinNumber: "111N078V03",
  //       //   productCode: "70N",
  //       //   premiumCalcPath: "newrinnRaksha",
  //       //   productDetailPath: "product-details/newrinraksha(single).html",
  //       //   subInsurancePlanLocalWebPage: "assets/html/rinnraksha.html",
  //       //   brochureDownloadLink: "https://www.sbilife.co.in/rinrakshabro",
  //       //   value: "Unit_RinnRkshaSngl",
  //       //   disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale`,
  //       //   description:
  //       //     "Put your worries to rest with SBI Life – RiNn Raksha. This plan covers your debt and pays off your financing institution in case any eventuality.",
  //       //   imgsrc: "../../assets/Images/70.png",
  //       //   keyPoints: `<ul><li>Comprehensive life insurance coverage for your loan</li><li>Choice of loan cover term</li></ul>`,
  //       // }
       
  //     ],
  //   },
  //   {
  //     productCategory: "Online Plans",
  //     products: [
  //       // {
  //       //   productName: "SBI Life - Smart Elite",
  //       //   uinNumber: "111L072V04",
  //       //   productCode: "53",
  //       //   premiumCalcPath: "",
  //       //   productDetailPath: "product-details/SmartElite.html",
  //       //   subInsurancePlanLocalWebPage: "",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-elite-brochure",
  //       //   value: "",
  //       //   description:
  //       //     "Exclusively crafted for HNIs (High Net-worth Individuals), SBI Life – Smart Elite allows you to maximize your savings through market-linked returns and features that empower you with greater control in managing your portfolio.",
  //       //   isOnlineProduct: true,
  //       //   buyNowLink:
  //       //     "https://smartcare.sbilife.co.in/epolicy/smartelite/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
  //       // },
  //       {
  //         productName: "SBI Life - eShield Next",
  //         uinNumber: "111N132V02",
  //         productCode: "2N",
  //         premiumCalcPath: "eShieldNext",
  //         productDetailPath: "../../assets/html/eShielsNext.html",
  //         subInsurancePlanLocalWebPage: "",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/eshield-next-brochure",
  //         value: "",
  //         disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.

  //                   For more details on risk factors, terms and conditions of riders please read the rider brochure carefully before concluding a sale.`,
  //         buyLink: "",
  //         description:
  //           "With SBI Life- eShield Next, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
  //         isOnlineProduct: true,
  //         buyNowLink:
  //           "https://smartcare.sbilife.co.in/epolicy/eShieldNext_AB/UI/PersonalDetailsMinor.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
  //       },
  //       // {
  //       //   productName: "SBI Life - eWealth",
  //       //   uinNumber: "111L100V03",
  //       //   productCode: "1Q",
  //       //   premiumCalcPath: "",
  //       //   productDetailPath: "SBI-life-products/product-details/eWealth.html",
  //       //   subInsurancePlanLocalWebPage: "",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/ewealth-insurance-brochure",
  //       //   value: "",
  //       //   disclaimer: "",
  //       //   buyLink: "",
  //       //   description:
  //       //     "You can now enjoy the benefits of ULIPs with a simplified, 3-step online buying process. SBI Life - eWealth Insurance, helps you grow your wealth. Avail twin benefits of market linked returns on your invested money and the security of life cover.",
  //       //   isOnlineProduct: true,
  //       //   buyNowLink:
  //       //     "https://smartcare.sbilife.co.in/epolicy/eWealth/UI/investment-details.aspx?utm_source=sbiBuyweb&utm_medium=referral&utm_campaign=eWealth",
  //       // },
  //       {
  //         productName: "SBI Life - Retire Smart",
  //         uinNumber: "111L094V03",
  //         productCode: "1H",
  //         premiumCalcPath: "retireSmart",
  //         productDetailPath:
  //           "SBI-life-products/product-details/RetireSmart.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/retire_smart.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/retire-smart-brochure",
  //         value: "Unit_pln2",
  //         disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //                   Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder is responsible for his/her decisions.
                    
  //                   SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Retire Smart  is the name of the unit linked Life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer.
                    
  //                   The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns.
                    
  //                   Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.
                    
  //                   For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         buyLink: "",
  //         description:
  //           "Enjoy an assured maturity benefit that secures your investment from market volatility, with SBI Life – Retire Smart. Secure your future by creating a retirement corpus with systematic investments during your earning years.",
  //         videoLinkUrl: "https://www.youtube.com/embed/EFRHpX24wM0",
  //         isOnlineProduct: true,
  //         buyNowLink:
  //           "https://smartcare.sbilife.co.in/epolicy/RetireSmart/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
  //         // videoLinkUrl: "http://sbi.life/r3tIr3"
  //       },
  //       {
  //         productName: "SBI Life - Smart Platina Plus",
  //         uinNumber: "111N133V06",
  //         productCode: "2X",
  //         premiumCalcPath: "smartPlatinaPlus",
  //         productDetailPath: "product-details/SmartPlatinaAssure.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-platina-plus-brochure",
  //         value: "TRAD_SmartPlatinaPlus",
  //         disclaimer:
  //           "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //         buyLink: "",
  //         description:
  //           "It's the little things in life that makes every moment more joyful. Have the assurance of that extra happiness and extra achievement with SBI Life - Smart Platina Plus which provides a regular guaranteed long term income so that you can go ahead and live a little more.",
  //         buyNowLink: `https://smartcare.sbilife.co.in/epolicy/SmartPlatinaPlus/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp`,
  //         // videoLinkUrl: "https://www.youtube.com/embed/kfMZbwNb8So",
  //         // isOnlineProduct: true,
  //         // buyNowLink: 'https://epolicy.sbilife.co.in/SmartPlatinaAssure/UI/PremiumCalculation.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp'
  //         // videoLinkUrl: "http://sbi.life/5ma4T"
  //       },
  //       {
  //         productName: "SBI Life - Smart Annuity Plus",
  //         uinNumber: "111N134V08",
  //         productCode: "2W",
  //         premiumCalcPath:
  //           "../tools-and-calculators/PremiumCalculator/PensionPlans/SmartAnnuityPlus/smartannuityplus.html",
  //         productDetailPath: "product-details/AnnuityPlus.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/annuity_plus.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-annuity-plus-brochure",
  //         value: "Unit_pln1",
  //         disclaimer: `Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life- Smart Annuity Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.`,
  //         buyLink: "",
  //         description:
  //           "Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life- Smart Annuity Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.",
  //         buyNowLink: `https://smartcare.sbilife.co.in/ePolicy/SmartAnnuityPlus/UI/Investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp`,
  //         // isOnlineProduct: true,
  //         // buyNowLink: 'https://epolicy.sbilife.co.in/AnnuityPlus/UI/PremiumCalculation.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp'
  //       },

  //       {
  //         productName: "SBI Life - Smart Platina Assure",
  //         uinNumber: "111N126V08",
  //         productCode: "2K",
  //         premiumCalcPath: "smartPlatinaAssure",
  //         productDetailPath:
  //           "SBI-life-products/product-details/SmartPlatinaAssure.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/smart-platina-brochure",
  //         value: "TRAD_SmartPlatinaAssure",
  //         disclaimer:
  //           "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //         buyLink: "",
  //         description:
  //           "SBI Life - Smart Platina Assure, an individual, Non-linked, Non-participating, Life Insurance Savings Product which assures guaranteed returns with an advantage of paying premiums for a limited term.",
  //         videoLinkUrl: "https://www.youtube.com/embed/kfMZbwNb8So",
  //         isOnlineProduct: true,
  //         buyNowLink:
  //           "https://smartcare.sbilife.co.in/epolicy/SmartPlatinaAssure/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
  //         // videoLinkUrl: "http://sbi.life/5ma4T"
  //       },
  //       {
  //         productName: "SBI Life - Saral Jeevan Bima",
  //         uinNumber: "111N128V02",
  //         productCode: "2Q",
  //         premiumCalcPath: "saralJeevanBima",
  //         productDetailPath:
  //           "SBI-life-products/product-details/saral-jeevan-bima.html",
  //         subInsurancePlanLocalWebPage: "",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/saral-jeevan-bima-brochure",
  //         value: "",
  //         disclaimer:
  //           "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //         buyLink: "",
  //         description:
  //           "Now get Protection and security for your family with a standard term plan at an affordable cost. With SBI Life - Saral Jeevan Bima a pure term plan ensure that your family is financially protected in case of any unforeseen circumstances.",
  //         isOnlineProduct: true,
  //         buyNowLink:
  //           "https://smartcare.sbilife.co.in/epolicy/SaralJeevanBima/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
  //       },
  //       // {
  //       //   productName: "SBI Life - Sampoorn Cancer Suraksha",
  //       //   uinNumber: "111N109V03",
  //       //   productCode: "2E",
  //       //   premiumCalcPath: "sampoornCancerSuraksha",
  //       //   productDetailPath:
  //       //     "SBI-life-products/product-details/sampoornacancersuraksha.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/sampoorn_cancer_suraksha.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/Sampoorn-Cancer-Suraksha-brochure",
  //       //   value: "Unit_pl4",
  //       //   disclaimer:
  //       //     "For details regarding the coverage, definitions, exclusions, waiting period, risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
  //       //   buyLink: "",
  //       //   description:
  //       //     "Avail the comprehensive benefits of SBI Life - Sampoorn Cancer Suraksha and prepare yourself financially to defeat Cancer. Buy online & get 5% discount on premium.",
  //       //   isOnlineProduct: true,
  //       //   buyNowLink:
  //       //     "https://smartcare.sbilife.co.in/epolicy/SampoornCancerSuraksha/UI/PremiumCalculation.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
  //       // },
  //       // {
  //       //   productName: "SBI Life - Smart Wealth Builder",
  //       //   uinNumber: "111L095V03",
  //       //   productCode: "1K",
  //       //   premiumCalcPath: "wealthBuilder",
  //       //   productDetailPath: "product-details/SmartWealthBuilder.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/smart_wealth_builder.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-wealth-builder-brochure",
  //       //   value: "Unit_4",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns.Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //       //             Unit Linked Life Insurance products are different from the traditional products and are subject to market risks.The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder/ insured is responsible for his/her decisions.

  //       //             SBI Life Insurance Co. Ltd. is the name of the insurance company and SBI Life – Smart Wealth Builder is only the name of the unit linked life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and the applicable charges, from your Insurance Advisor or the intermediary or the policy document from the insurer.

  //       //             The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns.Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   buyLink: "",
  //       //   description:
  //       //     "It’s time to start investing today to reap the benefits tomorrow. With SBI Life – Smart Wealth Builder, avail the benefit of enhanced investment opportunity by investing in one or many investment funds.",
  //       //   videoLinkUrl: "https://www.youtube.com/embed/nYG6DV6oKxA",
  //       //   buyNowLink: `https://smartcare.sbilife.co.in/epolicy/SmartWealthBuilder/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp`,
  //       //   // videoLinkUrl: "http://sbi.life/nYG6DV6"
  //       // },

  //       // {
  //       //   productName: "SBI Life - Smart InsureWealth Plus",
  //       //   uinNumber: "111L125V02",
  //       //   productCode: "2J",
  //       //   premiumCalcPath: "smartInsureWealthPlus",
  //       //   productDetailPath: "product-details/smartinsurewealthplus.html",
  //       //   subInsurancePlanLocalWebPage:
  //       //     "../../assets/html/smart_insure_wealth_plus.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-insurewealth-plus--brochure",
  //       //   value: "unit_8",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

  //       //             Various charges such as ‘Premium Allocation Charges’, ‘Fund Management Charges’ etc. are deducted. For the complete list of charges and their workings, please refer the Sales Brochure.

  //       //             Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder/insured is responsible for his/her decisions. SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Smart InsureWealth Plus is only the name of the unit linked Life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns. Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.

  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   buyLink: "",
  //       //   description:
  //       //     "SBI Life – Smart InsureWealth Plus plan gives you life insurance coverage along with disciplined savings, and wealth creation with the flexibility of Systematic Monthly Withdrawal. Choose between 3 investment strategies and 9 diverse funds under the Smart Choice Strategy.",
  //       //   buyNowLink: `https://smartcare.sbilife.co.in/epolicy/smartinsurewealthplus/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp`,
  //       // },
  //       // {
  //       //   productName: "SBI Life - Smart Champ Insurance",
  //       //   uinNumber: "111N098V03",
  //       //   productCode: "1P",
  //       //   premiumCalcPath:
  //       //     "../tools-and-calculators/PremiumCalculator/ChildFuturePlans/SmartChampInsurance/smartchampinsurance.html",
  //       //   productDetailPath: "product-details/smartchampinsurance.html",
  //       //   subInsurancePlanLocalWebPage: "../../assets/html/smart_champ.html",
  //       //   brochureDownloadLink:
  //       //     "https://www.sbilife.co.in/smart-champ-insurance-brochure",
  //       //   value: "Unit_plan1",
  //       //   disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges.
  //       //              The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company.
  //       //             These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.
  //       //             For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //       //   buyLink: "",
  //       //   description:
  //       //     "SBI Life - Smart Champ Insurance, a traditional participating child insurance plan, helps in securing your child's educational needs.",
  //       //   videoLinkUrl: "https://www.youtube.com/embed/xq1Hj9HF5K8",
  //       //   buyNowLink: `https://smartcare.sbilife.co.in/epolicy/SmartChamp/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp`,
  //       //   // videoLinkUrl: "http://sbi.life/5mChmp"
  //       // },
  //       {
  //         productName: "SBI Life - Retire Smart Plus",
  //         uinNumber: "111L135V02",
  //         productCode: "2Y",
  //         premiumCalcPath: "retireSmartPlus",
  //         productDetailPath: "product-details/saral-retirement-saver.html",
  //         subInsurancePlanLocalWebPage: "../../assets/html/saral_pension.html",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/retire-smart-plus-brochure",
  //         value: "Unit_pln3",
  //         disclaimer: `Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life-  Retire Smart Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.`,
  //         buyLink: "",
  //         description:
  //           "Ensure that the financial stability you enjoy today to explore various aspects of life continues even after you retire with SBI Life- Retire Smart Plus. It enables you to build the corpus you need to live comfortably in the second innings of your life.",
  //         buyNowLink: `https://smartcare.sbilife.co.in/epolicy/RetireSmartPlus/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp`,
  //       },
  //       {
  //         productName: "SBI Life - New Smart Samriddhi",
  //         uinNumber: "111N129V04",
  //         productCode: "2P",
  //         premiumCalcPath:
  //           "../tools-and-calculators/PremiumCalculator/SavingPlans/NewSmartSamriddhi/NewSmartSamriddhi.html",
  //         productDetailPath:
  //           "SBI-life-products/product-details/SmartSamriddhi.html",
  //         subInsurancePlanLocalWebPage: "",
  //         brochureDownloadLink:
  //           "https://www.sbilife.co.in/new-smart-samriddhi-brochure",
  //         value: "",
  //         disclaimer: `^The Guaranteed Additions (GA) would apply on the cumulative premiums paid, which is the sum of the premiums paid by the policyholder till date, excluding the applicable taxes, underwriting extra premiums and loading for the modal premium, if any, at the end of each policy year for in-force policies, at a simple rate.

  //                   It will be 5.5% for Annualized premium# less than Rs. 30,000 and 6.0% for Annualized premium# greater than or equal to Rs. 30,000.
                    
  //                   #Annualized Premium shall be the premium amount payable in a year, as chosen by the policyholder, excluding applicable taxes, underwriting extra premiums and loadings for modal premium, if any.
                    
  //                   For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
  //         buyLink: "",
  //         description:
  //           "SBI Life – New Smart Samriddhi provides protection cover to your family in case of an unfortunate event and also rewards your saving habit with assured additions.",
  //         isOnlineProduct: true,
  //         buyNowLink:
  //           "https://smartcare.sbilife.co.in/epolicy/NewSmartSamriddhi/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
  //       },
  //     ],
  //   },
  // ];

  allProductList = [
    {
      productCategory: "Protection Plans",
      products: [
        {
          productName: "SBI Life - Smart Shield Plus",
          uinNumber: "111N150V01",
          productCode: "4C",
          premiumCalcPath: "smartShieldPlus",
          productDetailPath: "product-details/smart_shield_plus.html",
          subInsurancePlanLocalWebPage: "",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-shield-plus-brochure",
          value: "",
          disclaimer:
            "With SBI Life- Smart Shield Plus, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
          description:
            "SBI Life – Smart Shield Plus is an Individual, Non-linked, Non-Participating, Life Insurance, Pure Risk Product with benefits crafted for your growing needs to create a secured life for Apne Liye, Apno Ke Liye.",
          imgsrc: "../../assets/Images/2N.png",
          keyPoints: `<ul><li>Three Plan Option and two rider option</li><li>Better Half Benefit Option & Death Benefit Payment Mode</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SmartShieldPlus/UI/PersonalDetailsMinor.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life - Smart Shield Premier",
          uinNumber: "111N145V01",
          productCode: "3K",
          premiumCalcPath: "smartShieldPremier",
          productDetailPath: "product-details/e_shield_next.html",
          subInsurancePlanLocalWebPage: "",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-shield-premier-brochure",
          value: "",
          disclaimer:
            "With SBI Life- Smart Shield Premier, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
          description:
            "Securing your loved one’s financial future is more important than ever. With SBI Life - Smart Shield Premier, an exclusive term plan offering higher coverage with flexible premium payment options.",
          imgsrc: "../../assets/Images/2N.png",
          keyPoints: `<ul><li>Three Plan Option and two rider option</li><li>Better Half Benefit Option & Death Benefit Payment Mode</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SmartShieldPremier/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life - Saral Jeevan Bima",
          uinNumber: "111N128V02",
          productCode: "2Q",
          premiumCalcPath: "saralJeevanBima",
          productDetailPath: "product-details/saral-jeevan-bima.html",
          subInsurancePlanLocalWebPage:
            "../../assets/html/saral_jeevan_bima.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/saral-jeevan-bima-brochure",
          value: "",
          disclaimer:
            "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
          description:
            "Now get Protection and security for your family with a standard term plan at an affordable cost. With SBI Life - Saral Jeevan Bima a pure term plan ensure that your family is financially protected in case of any unforeseen circumstances.",
          imgsrc: "../../assets/Images/2Q.png",
          keyPoints: `<ul><li>Standard Term plan – with Simple terms & conditions</li><li>Multiple premium payment options</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SaralJeevanBima/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life-Smart Swadhan Supreme",
          uinNumber: "111N140V02",
          productCode: "3D",
          premiumCalcPath: "smartSwadhanSupreme",
          productDetailPath: "product-details/SmartSwadhanPlus.html",
          subInsurancePlanLocalWebPage:
            "../../assets/html/smart_swadhan_plus.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-swadhan-supreme-brochure",
          value: "Unit_SwdhnPlus",
          disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "Secure your family’s future to ensure they lead a comfortable life without any financial hardship even when you are not around. Introducing SBI Life - Smart Swadhan Supreme, that provides life cover at affordable premiums and also returns total premium paid at the end of policy term, upon survival.",
          videoLinkUrl: "https://www.youtube.com/embed/F_gn_g1hNns",
          imgsrc: "../../assets/Images/3D.png",
          keyPoints: `<ul><li>Protection at reasonable cost</li><li>Refund of premiums</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SmartSwadhanSupreme/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life -Saral Swadhan Supreme",
          uinNumber: "111N139V02",
          productCode: "3F",
          premiumCalcPath: "saralSwadhanSupreme",
          productDetailPath: "product-details/SaralSwadhanPlus.html",
          subInsurancePlanLocalWebPage:
            "../../assets/html/saral_swadhan_plus.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/saral-swadhan-supreme-brochure",
          disclaimer:
            "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
          value: "Unit_SarlSwdn",
          description:
            "Now secure your family's future and financial well-being with SBI Life - Saral Swadhan Supreme and get return of total premium paid at the end of policy term, upon survival, that will not only safeguard your loved ones but also creates a financial safety net that circles back to you.",
          imgsrc: "../../assets/Images/1J.png",
          keyPoints: `<ul><li>Life cover throughout the policy term</li><li>Fixed maturity benefit</li></ul>`,
        },
        {
          productName: "SBI Life - Smart Swadhan Neo",
          uinNumber: "111N148V01",
          productCode: "3W",
          premiumCalcPath: "smartSwadhanNeo",
          productDetailPath: "product-details/SmartSwadhanPlus.html",
          subInsurancePlanLocalWebPage:
            "../../assets/html/smart_swadhan_plus.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-swadhan-neo-brochure",
          value: "Unit_SwdhnPlus",
          disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "Now get protection at a nominal cost, with the added benefit of getting your premiums back. With SBI Life –  Smart Swadhan Neo, get guaranteed return of premiums and assurance of protecting your family in case of in-force policies.",
          videoLinkUrl: "https://www.youtube.com/embed/F_gn_g1hNns",
          // videoLinkUrl: "http://sbi.life/sMsDVid"
          imgsrc: "../../assets/Images/1Z.png",
          keyPoints: `<ul><li>Protection at reasonable cost</li><li>Refund of premiums</li></ul>`,
        },
      ],
    },
    {
      productCategory: "Wealth Creation Plans",
      products: [
        {
          productName: "SBI Life - eWealth Plus",
          uinNumber: "111L147V01",
          productCode: "1Q",
          premiumCalcPath: "",
          productDetailPath: "product-details/eWealth.html",
          subInsurancePlanLocalWebPage: "",
          brochureDownloadLink:
            "https://www.sbilife.co.in/ewealth-plus-brochure",
          value: "",
          disclaimer: "",
          description:
            "You can now enjoy the benefits of ULIPs with a simplified, 3-step online buying process. SBI Life -  eWealth Plus, helps you grow your wealth. Avail twin benefits of market linked returns on your invested money and the security of life cover.",
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/eWealthPlus/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life - Smart Elite Plus",
          uinNumber: "111L146V01",
          productCode: "3S",
          premiumCalcPath: "smartElitePlus",
          productDetailPath: "product-details/SmartElite.html",
          subInsurancePlanLocalWebPage: "../../assets/html/smart_elite.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-elite-plus-brochure",
          value: "unit_2",
          disclaimer: `Various charges such as ‘Premium Allocation Charges’, ‘Policy Administration Charges’, ‘Fund Management Charges’ etc are deducted. For the complete list of charges and their workings, please refer the Sales Brochure.
                    All the charges except Premium Allocation Charges and Mortality Charges are subject to revision with prior approval of IRDAI.
                    **Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns.Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.
                    Unit Linked Life Insurance Products are different from the traditional insurance products and are subject to market risks. The premium paid in Unit Linked Insurance policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the insured / policyholder is responsible for his/her decisions.
                    SBI Life Insurance Company is only the name of the Insurance Company and SBI Life – Smart Elite Plus is only the name of the unit linked life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risks and the applicable charges, from your insurance agent or the intermediary or policy document.
                    The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns. Past performance of the Fund Options is not indicative of future performance.
                    All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.
                    For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "SBI Life – Smart Elite Plus provides life cover and allows you to maximize your savings through market-linked returns and features that empower you with greater control in managing your investment portfolio.",
          imgsrc: "../../assets/Images/53.png",
          keyPoints: `<ul><li>Wide range of funds</li><li>2 plan options to choose from</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/smarteliteplus/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life - Smart Fortune Builder",
          uinNumber: "111L142V01",
          productCode: "3M",
          premiumCalcPath: "smartFortuneBuilder",
          productDetailPath: "product-details/smartFortuneBuilder.html",
          subInsurancePlanLocalWebPage:
            "../../assets/html/smart_wealth_builder.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-fortune-builder-brochure",
          value: "Unit_4",
          disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns.Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.


                    Unit Linked Life Insurance products are different from the traditional products and are subject to market risks.The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder/ insured is responsible for his/her decisions.
                    
                    
                    SBI Life Insurance Co. Ltd. is the name of the insurance company and SBI Life – Smart Fortune Builder is only the name of the unit linked life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and the applicable charges, from your Insurance Advisor or the intermediary or the policy document from the insurer.
                    
                    
                    The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns.Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.
                    
                    
                    For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,

          description:
            "It’s time to start capitalizing today to reap the benefits tomorrow. With SBI Life – Smart Fortune Builder, avail the benefit of life coverage and enhanced wealth creation opportunity through market-linked returns. Also, get guaranteed additions* based on the policy term.",
          videoLinkUrl: "https://www.youtube.com/embed/nYG6DV6oKxA",
          imgsrc: "../../assets/Images/1K.png",
          keyPoints: `<ul><li>Guaranteed additions#</li><li>Enhanced investment options</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SmartFortuneBuilder/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life - Smart Privilege Plus",
          uinNumber: "111L143V01",
          productCode: "3N",
          premiumCalcPath: "smartPrivilegePlus",
          productDetailPath: "product-details/smartprivilege.html",
          subInsurancePlanLocalWebPage:
            "../../assets/html/smart_privilege.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-privilege-plus-brochure",
          value: "unit_6",
          disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.


                    Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder is responsible for his/her decisions.SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Smart Privilege plus is only the name of the unit linked life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns.
                    
                    
                    Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns.
                    
                    
                    Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.
                    
                    
                    For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "Presenting SBI Life – Smart Privilege Plus for UHNIs like you, grow your wealth by choosing from among 12 funds with unlimited free switches and redirections. Also, enjoy the benefit of insurance coverage as you multiply your investments.",
          imgsrc: "../../assets/Images/2B.png",
          keyPoints: `<ul><li>Specially crafted for UHNIs (Ultra High Net-worth Individuals)</li><li>Regular loyalty additions</li></ul>`,
        },
      ],
    },
    {
      productCategory: "Savings Plans",
      products: [
        {
          productName: "SBI Life - Smart Platina Plus",
          uinNumber: "111N133V06",
          productCode: "2X",
          premiumCalcPath: "smartPlatinaPlus",
          productDetailPath: "smartPlatinaPlus",
          subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-platina-plus-brochure",
          value: "TRAD_SmartPlatinaPlus",
          disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "It's the little things in life that makes every moment more joyful. Have the assurance of that extra happiness and extra achievement with SBI Life - Smart Platina Plus which provides a regular guaranteed long term income so that you can go ahead and live a little more.",
          imgsrc: "../../assets/Images/2X.png",
          keyPoints: `<ul><li>Enjoy regular Guaranteed income during payout period</li><li>Flexibility to suit your life goals</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SmartPlatinaPlus/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        // TODO:Purge Platina Assure
        // {
        //   productName: "SBI Life - Smart Platina Assure",
        //   uinNumber: "111N126V08",
        //   productCode: "2K",
        //   premiumCalcPath: "smartPlatinaAssure",
        //   productDetailPath: "product-details/SmartPlatinaAssure.html",
        //   subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
        //   brochureDownloadLink:
        //     "https://www.sbilife.co.in/smart-platina-brochure",
        //   value: "TRAD_SmartPlatinaAssure",
        //   disclaimer:
        //     "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
        //   description:
        //     "SBI Life - Smart Platina Assure, an individual, Non-linked, Non-participating, Life Insurance Savings Product which assures guaranteed returns with an advantage of paying premiums for a limited term.",
        //   videoLinkUrl: "https://www.youtube.com/embed/kfMZbwNb8So",
        //   imgsrc: "../../assets/Images/2K.png",
        //   keyPoints: `<ul><li>Premium payment for 6 or 7 years</li><li>Choice of monthly or yearly payments</li></ul>`,
        //   isOnlineProduct: true,
        //   buyNowLink:
        //     "https://smartcare.sbilife.co.in/epolicy/SmartPlatinaAssure/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        // },
        {
          productName: "SBI Life - Smart Platina Supreme",
          uinNumber: "111N171V03",
          productCode: "3G",
          premiumCalcPath: "smartPlatinaSupreme",
          productDetailPath: "smartPlatinaSupreme",
          subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-platina-supreme-brochure",
          value: "TRAD_SmartPlatinaPlus",
          disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "Choose SBI Life - Smart Platina Supreme to protect your future financially with regular guaranteed benefits. Feel the confidence in every step, as you fulfil your promises to your loved ones and make your own aspirations a reality.",
          imgsrc: "../../assets/Images/2X.png",
          keyPoints: `<ul><li>Enjoy regular Guaranteed income during payout period</li><li>Flexibility to suit your life goals</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SmartPlatinaSupreme/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life - Smart Bachat Plus",
          uinNumber: "111N170V01",
          productCode: "4A",
          premiumCalcPath: "smartBachatPlus",
          productDetailPath: "product-details/SmartBachat.html",
          subInsurancePlanLocalWebPage: "../../assets/html/smart_bachat.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-bachat-plus-brochure",
          value: "Unit_SmrtBcht",
          disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.

                    For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "SBI Life – Smart Bachat Plus is an Individual, Non-Linked, Participating, Life Insurance, Savings Product. You can choose one of the two benefit options available under the product i.e. Life or Life Plus with in-built Accidental Death & Accidental Total Permanent Disability (AD&ATPD) benefit.",
          videoLinkUrl: "https://www.youtube.com/embed/3iy7Fv0gbC4",
          imgsrc: "../../assets/Images/2D.png",
          keyPoints: `<ul><li>Limited premium payment term</li><li>Two plan options</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SmartBachatPlus/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life - Smart Money Back Plus",
          uinNumber: "111N174V02",
          productCode: "4B",
          premiumCalcPath: "smartMoneyBackPlus",
          productDetailPath: "product-details/e_shield_next.html",
          subInsurancePlanLocalWebPage: "",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-money-back-plus-brochure",
          value: "",
          disclaimer:
            "SBI Life – Smart Money Back Plus, a thoughtfully designed plan that ensures payouts at regular intervals, while also providing life insurance protection throughout the policy term. It's a seamless way to plan ahead and ensure you stay committed towards life’s key milestones with complete peace of mind.",
          description:
            "SBI Life – Smart Money Back Plus, a thoughtfully designed plan that ensures payouts at regular intervals, while also providing life insurance protection throughout the policy term. It's a seamless way to plan ahead and ensure you stay committed towards life’s key milestones with complete peace of mind.",
          imgsrc: "../../assets/Images/2N.png",
          keyPoints: `<ul><li>Three Plan Option and two rider option</li><li>Better Half Benefit Option & Death Benefit Payment Mode</li></ul>`,
        },
        {
          productName: "SBI Life - Smart Money Back Saver",
          uinNumber: "111N176V01",
          productCode: "4D",
          premiumCalcPath: "smartMoneyBackSaver",
          productDetailPath: "product-details/e_shield_next.html",
          subInsurancePlanLocalWebPage: "",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-money-back-saver-brochure",
          value: "",
          disclaimer:
            "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
          description:
            "A Regular Premium product, where the premium payment term is same as policy term and offers periodic payouts at defined intervals while providing life insurance coverage throughout the policy term. It enables you to stay focused on your ambitions and empower your future with unwavering confidence.",
          imgsrc: "../../assets/Images/2N.png",
          keyPoints: `<ul><li>Three Plan Option and two rider option</li><li>Better Half Benefit Option & Death Benefit Payment Mode</li></ul>`,
        },
        // {
        //   productName: "SBI Life - Smart Swadhan Neo",
        //   uinNumber: "111N148V01",
        //   productCode: "3W",
        //   premiumCalcPath: "smartSwadhanNeo",
        //   productDetailPath: "product-details/SmartSwadhanPlus.html",
        //   subInsurancePlanLocalWebPage:
        //     "../../assets/html/smart_swadhan_plus.html",
        //   brochureDownloadLink:
        //     "https://www.sbilife.co.in/smart-swadhan-neo-brochure",
        //   value: "Unit_SwdhnPlus",
        //   disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
        //   description:
        //     "Now get protection at a nominal cost, with the added benefit of getting your premiums back. With SBI Life –  Smart Swadhan Neo, get guaranteed return of premiums and assurance of protecting your family in case of in-force policies.",
        //   videoLinkUrl: "https://www.youtube.com/embed/F_gn_g1hNns",
        //   // videoLinkUrl: "http://sbi.life/sMsDVid"
        //   imgsrc: "../../assets/Images/1Z.png",
        //   keyPoints: `<ul><li>Protection at reasonable cost</li><li>Refund of premiums</li></ul>`,
        // },
        {
          productName: "SBI Life - Smart Lifetime Saver",
          uinNumber: "111N136V02",
          productCode: "2Z",
          premiumCalcPath: "smartLifetimeSaver",
          productDetailPath: "product-details/SaralSwadhanPlus.html",
          subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-lifetime-saver-brochure",
          disclaimer: `For more details on risk factors, terms and conditions please read sales brochure carefully before concluding a sale. For more details on Riders, terms and conditions please read rider brochure.`,
          value: "",
          description:
            "SBI Life - Smart Lifetime Saver is an Individual, Non-Linked, Participating (PAR), Whole Life Insurance Savings product. With this comprehensive plan, you get regular guaranteed and non-guaranteed survival income in the form of Cash Bonus, if declared, that helps plan your legacy while enjoying protection for lifetime. This accompanied with the flexibility to accrue or take income as and when due enables you to protect your family's financial future.",
        },
        {
          productName: "SBI Life - New Smart Samriddhi",
          uinNumber: "111N129V05",
          productCode: "2P",
          premiumCalcPath: "newSmartSamriddhi",
          productDetailPath: "product-details/SmartSamriddhi.html",
          subInsurancePlanLocalWebPage:
            "../../assets/html/new_smart_samriddhi.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/new-smart-samriddhi-brochure",
          value: "TRAD_NewSmartSamriddhi",
          disclaimer: `^The Guaranteed Additions (GA) would apply on the cumulative premiums paid, which is the sum of the premiums paid by the policyholder till date, excluding the applicable taxes, underwriting extra premiums and loading for the modal premium, if any, at the end of each policy year for in-force policies, at a simple rate.

                    It will be 5.5% for Annualized premium# less than Rs. 30,000 and 6.0% for Annualized premium# greater than or equal to Rs. 30,000.
                    
                    #Annualized Premium shall be the premium amount payable in a year, as chosen by the policyholder, excluding applicable taxes, underwriting extra premiums and loadings for modal premium, if any.
                    
                    For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "SBI Life – New Smart Samriddhi provides protection cover to your family in case of an unfortunate event and also rewards your saving habit with assured additions.",
          videoLinkUrl: "",
        },
        {
          productName: "SBI Life - Smart Platina Advantage",
          uinNumber: "111N175V01",
          productCode: "4E",
          premiumCalcPath: "smartPlatinaAdvantage",
          productDetailPath: "product-details/SmartPlatinaAssure.html",
          subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-platina-advantage-brochure",
          value: "TRAD_SmartPlatinaAssure",
          disclaimer:
            "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
          description:
            "SBI Life - Smart Platina Advantage, an individual, Non-linked, Non-participating, Life Insurance Savings Product which assures guaranteed returns with an advantage of paying premiums for a limited term.",
          videoLinkUrl: "https://www.youtube.com/embed/kfMZbwNb8So",
          imgsrc: "../../assets/Images/2K.png",
          keyPoints: `<ul><li>Premium payment for 6 or 7 years</li><li>Choice of monthly or yearly payments</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SmartPlatinaAdvantage/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
      ],
    },
    {
      productCategory: "Child Plans",
      products: [
        {
          productName: "SBI Life - Smart Scholar Plus",
          uinNumber: "111L144V01",
          productCode: "3Q",
          premiumCalcPath: "smartScholarPlus",
          productDetailPath: "product-details/SmartScholar.html",
          subInsurancePlanLocalWebPage: "../../assets/html/smart_scholar.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-scholar-plus-brochure",
          value: "Unit_plan2",
          disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

                    Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder/insured is responsible for his/her decisions.
                    
                    SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Smart Scholar Plus is only the name of the unit linked Life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer.
                    
                    The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns. Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.
                    
                    For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "Give your child the independence to choose their dreams with SBI Life - Smart Scholar Plus that fulfills your child’s dreams proactively by creating a corpus for a secured financial future through market linked returns, against all odds.",
          imgsrc: "../../assets/Images/51.png",
          keyPoints: `<ul><li>Market-linked returns</li><li>Periodic loyalty additions</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SmartScholarPlus/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life - Smart Platina Young Achiever",
          uinNumber: "111N173V02",
          productCode: "3Y",
          premiumCalcPath: "smartPlatinaYoungAchiever",
          productDetailPath: "product-details/smartPlatianYoumgaciever.html",
          subInsurancePlanLocalWebPage: "../../assets/html/smart_champ.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-platina-young-achiever-brochure",
          value: "Unit_plan1",
          disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges. The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary,
                    depending on the investment experience of the Company. These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.
                    For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "SBI Life - Smart Platina Young Achiever, a traditional non-participating child insurance plan, helps in securing your child's educational needs.",
          videoLinkUrl: "https://www.youtube.com/embed/xq1Hj9HF5K8",
          imgsrc: "../../assets/Images/1P.png",
          keyPoints: `<ul><li>Payouts based on your child's age</li><li>Premium waiver benefit</li></ul>`,
        },
        {
          productName: "SBI Life - Smart Future Star",
          uinNumber: "111N172V01",
          productCode: "3X",
          premiumCalcPath: "smartFutureStar",
          productDetailPath: "product-details/SmartFutureStar.html",
          subInsurancePlanLocalWebPage: "../../assets/html/smart_scholar.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-future-star-brochure",
          value: "Unit_plan2",
          disclaimer: `**Assumed rates of returns @4% and @8% p. a. respectively, are only illustrative scenarios at these rates after considering all applicable charges.
                    The bonus rates are assumed constant during the bonus accrual period, where as actual bonus could vary, depending on the investment experience of the Company.
                   These are not guaranteed and they are not higher or lower limits of returns. Returns are dependent on a number of factors including future investment performance.
                    For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "SBI Life - Smart Future Star, a traditional participating child insurance plan, helps in securing your child's educational needs.",
          imgsrc: "../../assets/Images/51.png",
          keyPoints: `<ul><li>Market-linked returns</li><li>Periodic loyalty additions</li></ul>`,
        },
      ],
    },
    {
      productCategory: "Retirement Plans",
      products: [
        {
          productName: "SBI Life - Retire Smart Plus",
          uinNumber: "111L135V02",
          productCode: "2Y",
          premiumCalcPath: "retireSmartPlus",
          productDetailPath: "product-details/saral-retirement-saver.html",
          subInsurancePlanLocalWebPage: "../../assets/html/saral_pension.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/retire-smart-plus-brochure",
          value: "Unit_pln3",
          disclaimer: `Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life-  Retire Smart Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.`,
          description:
            "Ensure that the financial stability you enjoy today to explore various aspects of life continues even after you retire with SBI Life- Retire Smart Plus. It enables you to build the corpus you need to live comfortably in the second innings of your life.",
          imgsrc: "../../assets/Images/2Y.png",
          keyPoints: `<ul><li>Safeguarding against market volatility through the 'Advantage Plan'</li><li>Minimum assured maturity amount</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/RetireSmartPlus/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life - Smart Annuity Plus",
          uinNumber: "111N134V10",
          productCode: "2W",
          premiumCalcPath: "smartAnnuityPlus",
          productDetailPath: "product-details/AnnuityPlus.html",
          subInsurancePlanLocalWebPage: "../../assets/html/annuity_plus.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-annuity-plus-brochure",
          value: "Unit_pln1",
          disclaimer: `Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life- Smart Annuity Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.`,
          description:
            "Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life- Smart Annuity Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.",
          imgsrc: "../../assets/Images/2W.png",
          keyPoints: `<ul><li>Freedom to choose from wide range of Annuity Options</li><li>Benefit of higher annuity payouts for large premium</li></ul>`,
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SmartAnnuityPlus/UI/investment-details.aspx?utm_source=smartcare&utm_medium=organic&utm_campaign=smartcare_customerlogin_buyonline",
        },
        {
          productName: "SBI Life - Smart Annuity Income",
          uinNumber: "111N149V04",
          productCode: "3H",
          premiumCalcPath: "smartAnnuityIncome",
          productDetailPath: "product-details/AnnuityPlus.html",
          subInsurancePlanLocalWebPage: "../../assets/html/annuity_plus.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-annuity-income-brochure",
          value: "Unit_pln1",
          disclaimer: `Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life - Smart Annuity Income. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.`,
          description:
            "SBI Life – Smart Annuity Income, an Individual, Non-Linked, Non-Participating, General Annuity product. With payment of one-time premium, you receive fixed annuity payments throughout your life, irrespective of future market conditions safeguarding your financial future post retirement.The product will only be offered to the subscribers of the National Pension Scheme (NPS) regulated by the Pension Fund Regulatory and Development Authority (PFRDA).",
          imgsrc: "../../assets/Images/2W.png",
          keyPoints: `<ul><li>Freedom to choose from wide range of Annuity Options</li><li>Benefit of higher annuity payouts for large premium</li></ul>`,
        },
        {
          productName: "SBI Life - Saral Pension",
          uinNumber: "111N130V03",
          productCode: "2R",
          premiumCalcPath: "saralPension",
          productDetailPath: "product-details/saralpension.html",
          subInsurancePlanLocalWebPage: "../../assets/html/annuity_plus.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/saral-pension-brochure",
          value: "Unit_pln1",
          disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          description:
            "Save enough to secure the golden years of your life. Make sure your future is as comfortable as your present with the SBI Life – Saral Pension. This plan provides you regular income with return of purchase price. Choosing this plan takes care of all your financial worries post active work life.",
          imgsrc: "../../assets/Images/2R.png",
          keyPoints: `<ul><li>Build retirement corpus</li><li>Regular simple reversionary bonuses</li></ul>`,
        },
      ],
    },
    {
      productCategory: "Group Loan Protection Plans",
      products: [
        {
          productName: "SBI Life - RiNn Raksha",
          uinNumber: "111N078V03",
          productCode: "70",
          premiumCalcPath: "rinnRaksha",
          productDetailPath: "product-details/rinnraksha(single).html",
          subInsurancePlanLocalWebPage: "assets/html/rinnraksha.html",
          brochureDownloadLink: "https://www.sbilife.co.in/rinrakshabro",
          value: "Unit_RinnRkshaSngl",
          disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale`,
          description:
            "Put your worries to rest with SBI Life – RiNn Raksha. This plan covers your Loan and pays off outstanding loan liability to your financing institution in case any eventuality.",
          imgsrc: "../../assets/Images/70.png",
          keyPoints: `<ul><li>Comprehensive life insurance coverage for your loan</li><li>Choice of loan cover term</li></ul>`,
        },
      ],
    },
    {
      productCategory: "Online Plans",
      products: [
        {
          productName: "SBI Life - eShield Next",
          uinNumber: "111N132V02",
          productCode: "2N",
          premiumCalcPath: "eShieldNext",
          productDetailPath: "../../assets/html/eShielsNext.html",
          subInsurancePlanLocalWebPage: "",
          brochureDownloadLink:
            "https://www.sbilife.co.in/eshield-next-brochure",
          value: "",
          disclaimer: `For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.

                    For more details on risk factors, terms and conditions of riders please read the rider brochure carefully before concluding a sale.`,
          buyLink: "",
          description:
            "With SBI Life- eShield Next, give a boost to your financial immunity. It is a new age protection plan which has been thoughtfully crafted for you to meet not only your present requirements but also take care of your changing responsibilities as the life goes along.",
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/eShieldNext_AB/UI/PersonalDetailsMinor.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
        },
        {
          productName: "SBI Life - Retire Smart",
          uinNumber: "111L094V03",
          productCode: "1H",
          premiumCalcPath: "retireSmart",
          productDetailPath:
            "SBI-life-products/product-details/RetireSmart.html",
          subInsurancePlanLocalWebPage: "../../assets/html/retire_smart.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/retire-smart-brochure",
          value: "Unit_pln2",
          disclaimer: `**Assumed rates of returns @4% and @8% p. a., are only illustrative scenarios at these rates after considering all applicable charges. These are not guaranteed and they are not higher or lower limits of returns. Unit Linked Life Insurance products are subject to market risks. The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans and their future prospects or returns.

                    Unit Linked Life Insurance products are different from the traditional products and are subject to market risks. The premium paid in Unit Linked policies are subject to investment risks associated with capital markets and the NAVs of the units may go up or down based on the performance of fund and factors influencing the capital market and the policyholder is responsible for his/her decisions.
                    
                    SBI Life Insurance Co. Ltd. is only the name of the insurance company and SBI Life – Retire Smart  is the name of the unit linked Life insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. Please know the associated risk and applicable charges from your Insurance Advisor or the intermediary or the policy document from the insurer.
                    
                    The various funds offered under this contract are the names of the funds and do not in any way indicate the quality of these plans, their future prospects or returns.
                    
                    Past performance of the Fund Options is not indicative of future performance. All benefits payable under this policy are subject to tax laws and other fiscal enactments in-effect from time to time, please consult your tax advisor for details.
                    
                    For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          buyLink: "",
          description:
            "Enjoy an assured maturity benefit that secures your investment from market volatility, with SBI Life – Retire Smart. Secure your future by creating a retirement corpus with systematic investments during your earning years.",
          videoLinkUrl: "https://www.youtube.com/embed/EFRHpX24wM0",
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/RetireSmart/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
        },
        {
          productName: "SBI Life - Smart Platina Plus",
          uinNumber: "111N133V06",
          productCode: "2X",
          premiumCalcPath: "smartPlatinaPlus",
          productDetailPath: "product-details/SmartPlatinaAssure.html",
          subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-platina-plus-brochure",
          value: "TRAD_SmartPlatinaPlus",
          disclaimer:
            "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
          buyLink: "",
          description:
            "It's the little things in life that makes every moment more joyful. Have the assurance of that extra happiness and extra achievement with SBI Life - Smart Platina Plus which provides a regular guaranteed long term income so that you can go ahead and live a little more.",
          buyNowLink: `https://smartcare.sbilife.co.in/epolicy/SmartPlatinaPlus/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp`,
          videoLinkUrl: "https://www.youtube.com/embed/kfMZbwNb8So",
        },
        {
          productName: "SBI Life - Smart Annuity Plus",
          uinNumber: "111N134V08",
          productCode: "2W",
          premiumCalcPath:
            "../tools-and-calculators/PremiumCalculator/PensionPlans/SmartAnnuityPlus/smartannuityplus.html",
          productDetailPath: "product-details/AnnuityPlus.html",
          subInsurancePlanLocalWebPage: "../../assets/html/annuity_plus.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/smart-annuity-plus-brochure",
          value: "Unit_pln1",
          disclaimer: `Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life- Smart Annuity Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.`,
          buyLink: "",
          description:
            "Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life- Smart Annuity Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.",
          buyNowLink: `https://smartcare.sbilife.co.in/ePolicy/SmartAnnuityPlus/UI/Investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp`,
          // isOnlineProduct: true,
          // buyNowLink: 'https://epolicy.sbilife.co.in/AnnuityPlus/UI/PremiumCalculation.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp'
        },

        // {
        //   productName: "SBI Life - Smart Platina Assure",
        //   uinNumber: "111N126V08",
        //   productCode: "2K",
        //   premiumCalcPath: "smartPlatinaAssure",
        //   productDetailPath:
        //     "SBI-life-products/product-details/SmartPlatinaAssure.html",
        //   subInsurancePlanLocalWebPage: "../../assets/html/platina.html",
        //   brochureDownloadLink:
        //     "https://www.sbilife.co.in/smart-platina-brochure",
        //   value: "TRAD_SmartPlatinaAssure",
        //   disclaimer:
        //     "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
        //   buyLink: "",
        //   description:
        //     "SBI Life - Smart Platina Assure, An Individual, Non-linked, Non-participating, Life Insurance savings product which assures guaranteed returns with an advantage of paying premiums for a limited term.",
        //   videoLinkUrl: "https://www.youtube.com/embed/kfMZbwNb8So",
        //   isOnlineProduct: true,
        //   buyNowLink:
        //     "https://smartcare.sbilife.co.in/epolicy/SmartPlatinaAssure/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
        //   // videoLinkUrl: "http://sbi.life/5ma4T"
        // },
        {
          productName: "SBI Life - Saral Jeevan Bima",
          uinNumber: "111N128V02",
          productCode: "2Q",
          premiumCalcPath: "saralJeevanBima",
          productDetailPath:
            "SBI-life-products/product-details/saral-jeevan-bima.html",
          subInsurancePlanLocalWebPage: "",
          brochureDownloadLink:
            "https://www.sbilife.co.in/saral-jeevan-bima-brochure",
          value: "",
          disclaimer:
            "For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.",
          buyLink: "",
          description:
            "Now get Protection and security for your family with a standard term plan at an affordable cost. With SBI Life - Saral Jeevan Bima a pure term plan ensure that your family is financially protected in case of any unforeseen circumstances.",
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/SaralJeevanBima/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
        },
        {
          productName: "SBI Life - Retire Smart Plus",
          uinNumber: "111L135V02",
          productCode: "2Y",
          premiumCalcPath: "retireSmartPlus",
          productDetailPath: "product-details/saral-retirement-saver.html",
          subInsurancePlanLocalWebPage: "../../assets/html/saral_pension.html",
          brochureDownloadLink:
            "https://www.sbilife.co.in/retire-smart-plus-brochure",
          value: "Unit_pln3",
          disclaimer: `Achieve a stress-free retirement with the regular guaranteed income provided by SBI Life-  Retire Smart Plus. This is an annuity plan that offers both immediate and deferred annuity options as well as joint life options that financially secures your loved ones while ensuring you a relaxed retired life.`,
          buyLink: "",
          description:
            "Ensure that the financial stability you enjoy today to explore various aspects of life continues even after you retire with SBI Life- Retire Smart Plus. It enables you to build the corpus you need to live comfortably in the second innings of your life.",
          buyNowLink: `https://smartcare.sbilife.co.in/epolicy/RetireSmartPlus/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp`,
        },
        {
          productName: "SBI Life - New Smart Samriddhi",
          uinNumber: "111N129V04",
          productCode: "2P",
          premiumCalcPath:
            "../tools-and-calculators/PremiumCalculator/SavingPlans/NewSmartSamriddhi/NewSmartSamriddhi.html",
          productDetailPath:
            "SBI-life-products/product-details/SmartSamriddhi.html",
          subInsurancePlanLocalWebPage: "",
          brochureDownloadLink:
            "https://www.sbilife.co.in/new-smart-samriddhi-brochure",
          value: "",
          disclaimer: `^The Guaranteed Additions (GA) would apply on the cumulative premiums paid, which is the sum of the premiums paid by the policyholder till date, excluding the applicable taxes, underwriting extra premiums and loading for the modal premium, if any, at the end of each policy year for in-force policies, at a simple rate.

                    It will be 5.5% for Annualized premium# less than Rs. 30,000 and 6.0% for Annualized premium# greater than or equal to Rs. 30,000.
                    
                    #Annualized Premium shall be the premium amount payable in a year, as chosen by the policyholder, excluding applicable taxes, underwriting extra premiums and loadings for modal premium, if any.
                    
                    For more details on risk factors, terms and conditions please read the sales brochure carefully before concluding a sale.`,
          buyLink: "",
          description:
            "SBI Life – New Smart Samriddhi provides protection cover to your family in case of an unfortunate event and also rewards your saving habit with assured additions.",
          isOnlineProduct: true,
          buyNowLink:
            "https://smartcare.sbilife.co.in/epolicy/NewSmartSamriddhi/UI/investment-details.aspx?utm_source=google_organic&utm_medium=refferal&utm_campaign=sbicp",
        },
      ],
    },
  ];
}
