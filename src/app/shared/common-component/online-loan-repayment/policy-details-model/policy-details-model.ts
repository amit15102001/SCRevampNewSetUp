export class PolicyDetailsModel {
    isPolicyDetailsAvailable: boolean;
    policyNumber: string;
    proposalNumber: string;
    productName: string;
    planName: string;
    policyType: string;
    policyHolder: string;
    lifeAssuredName: string;
    doc: string;
    sumAssured: string;
    policyTerm: string;
    premiumTerm: string;
    nextDueDate: string;
    pptEndDate: string;
    instantPremium: string;
    preDueDate: string;
    proposalStartDate: string;
    proposalEndDate: string;
    frequency: string;
    type: string;
    accountNumber: string;
    ifscCode: string;
    UIN: string;

    constructor(
        isPolicyDetailsAvailable: boolean = false,
        policyNumber: string = "",
        proposalNumber: string = "",
        productName: string = "",
        planName: string = "",
        policyType: string = "",
        policyHolder: string = "",
        lifeAssuredName: string = "",
        doc: string = "",
        accountNumber: string = "",
        ifscCode: string = "",
        sumAssured: string = "",
        policyTerm: string = "",
        premiumTerm: string = "",
        nextDueDate: string = "",
        instantPremium: string = "",
        pptEndDate: string = "",
        preDueDate: string = "",
        proposalStartDate: string = "",
        proposalEndDate: string = "",
        frequency: string = "",
        type: string = "",
        UIN: string = "",
    ) {
        this.isPolicyDetailsAvailable = isPolicyDetailsAvailable;
        this.policyNumber = policyNumber ? policyNumber : "";
        this.proposalNumber = proposalNumber ? proposalNumber : "";
        this.productName = productName ? productName : "";
        this.planName = planName ? planName : "";
        this.policyType = policyType ? policyType : "";
        this.policyHolder = policyHolder ? policyHolder : "";
        this.lifeAssuredName =
            lifeAssuredName && JSON.stringify(lifeAssuredName) !== "{}"
                ? lifeAssuredName
                : "";
        this.doc = doc ? doc : "";
        this.sumAssured = sumAssured ? sumAssured : "";
        this.policyTerm = policyTerm ? policyTerm : "";
        this.premiumTerm = premiumTerm ? premiumTerm : "";
        this.nextDueDate = nextDueDate ? nextDueDate : "";
        this.pptEndDate = pptEndDate ? pptEndDate : "";
        this.instantPremium = instantPremium ? instantPremium : "";
        this.preDueDate = preDueDate ? preDueDate : "";
        this.proposalStartDate = proposalStartDate ? proposalStartDate : "";
        this.proposalEndDate = proposalEndDate ? proposalEndDate : "";
        this.frequency = frequency ? frequency : "";
        this.type = type ? type : "";
        this.accountNumber = accountNumber ? accountNumber : "";
        this.ifscCode = ifscCode ? ifscCode : "";
        this.UIN = UIN ? UIN : "";
    }
}
