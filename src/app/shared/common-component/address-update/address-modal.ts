export class AddressModal {
    //HOLDER DETAILS
    NAME: string
    GENDER: string
    DOB: string
    FATHER_NAME: string
    MOTHER_NAME: string
    TYPE_OF_PROOF_CHOOSEN: string
    MOBILE_NO: string
    EMAIL_ID: String
    PROOF_ID_NUMBER: string
    PHOTO: string


    // PERMANENT ADDRESS DETAILS
    PA_ADDRESS_LINE1: string
    PA_ADDRESS_LINE2: string
    PA_ADDRESS_LINE3: string
    PA_CITY: string
    PA_DISTRICT: string
    PA_STATE: string
    PA_COUNTRY: string
    PA_PINCODE: String

    //CORRESPONDING ADDRESS DETAILS
    CA_ADDRESS_LINE1: string
    CA_ADDRESS_LINE2: string
    CA_ADDRESS_LINE3: string
    CA_CITY: string
    CA_DISTRICT: string
    CA_STATE: string
    CA_COUNTRY: string
    CA_PINCODE: String

    constructor(
        PHOTO = "",
        NAME = "",
        GENDER = "",
        DOB = "",
        FATHER_NAME = "",
        MOTHER_NAME = "",
        TYPE_OF_PROOF_CHOOSEN = "",
        MOBILE_NO = "",
        EMAIL_ID = "",
        PROOF_ID_NUMBER = "",
        PA_ADDRESS_LINE1 = "",
        PA_ADDRESS_LINE2 = "",
        PA_ADDRESS_LINE3 = "",
        PA_CITY = "",
        PA_DISTRICT = "",
        PA_STATE = "",
        PA_COUNTRY = "",
        PA_PINCODE = "",
        CA_ADDRESS_LINE1 = "",
        CA_ADDRESS_LINE2 = "",
        CA_ADDRESS_LINE3 = "",
        CA_CITY = "",
        CA_DISTRICT = "",
        CA_STATE = "",
        CA_COUNTRY = "",
        CA_PINCODE = "",

    ) {
        this.PHOTO = JSON.stringify(PHOTO) == '{}' ? '-' : PHOTO
        this.NAME = JSON.stringify(NAME) == '{}' ? '-' : NAME;
        this.GENDER = JSON.stringify(GENDER) == '{}' ? '-' : GENDER;
        this.DOB = JSON.stringify(DOB) == '{}' ? '-' : DOB;
        this.FATHER_NAME = JSON.stringify(FATHER_NAME) == '{}' ? '-' : FATHER_NAME;
        this.MOTHER_NAME = JSON.stringify(MOTHER_NAME) == '{}' ? '-' : MOTHER_NAME;
        this.TYPE_OF_PROOF_CHOOSEN = JSON.stringify(TYPE_OF_PROOF_CHOOSEN) == '{}' ? '-' : TYPE_OF_PROOF_CHOOSEN;
        this.MOBILE_NO = JSON.stringify(MOBILE_NO) == '{}' ? '-' : MOBILE_NO;
        this.EMAIL_ID = JSON.stringify(EMAIL_ID) == '{}' ? '-' : EMAIL_ID;
        this.PROOF_ID_NUMBER = JSON.stringify(PROOF_ID_NUMBER) == '{}' ? '-' : PROOF_ID_NUMBER;
        this.PA_ADDRESS_LINE1 = JSON.stringify(PA_ADDRESS_LINE1) == '{}' ? '-' : PA_ADDRESS_LINE1;
        this.PA_ADDRESS_LINE2 = JSON.stringify(PA_ADDRESS_LINE2) == '{}' ? '-' : PA_ADDRESS_LINE2;
        this.PA_ADDRESS_LINE3 = JSON.stringify(PA_ADDRESS_LINE3) == '{}' ? '-' : PA_ADDRESS_LINE3;
        this.PA_CITY = JSON.stringify(PA_CITY) == '{}' ? '-' : PA_CITY;
        this.PA_DISTRICT = JSON.stringify(PA_DISTRICT) == '{}' ? '-' : PA_DISTRICT;
        this.PA_STATE = JSON.stringify(PA_STATE) == '{}' ? '-' : PA_STATE;
        this.PA_COUNTRY = JSON.stringify(PA_COUNTRY) == '{}' ? '-' : PA_COUNTRY;
        this.PA_PINCODE = JSON.stringify(PA_PINCODE) == '{}' ? '-' : PA_PINCODE;
        this.CA_ADDRESS_LINE1 = JSON.stringify(CA_ADDRESS_LINE1) == '{}' ? '-' : CA_ADDRESS_LINE1;
        this.CA_ADDRESS_LINE2 = JSON.stringify(CA_ADDRESS_LINE2) == '{}' ? '-' : CA_ADDRESS_LINE2;
        this.CA_ADDRESS_LINE3 = JSON.stringify(CA_ADDRESS_LINE3) == '{}' ? '-' : CA_ADDRESS_LINE3;
        this.CA_CITY = JSON.stringify(CA_CITY) == '{}' ? '-' : CA_CITY;
        this.CA_DISTRICT = JSON.stringify(CA_DISTRICT) == '{}' ? '-' : CA_DISTRICT;
        this.CA_STATE = JSON.stringify(CA_STATE) == '{}' ? '-' : CA_STATE;
        this.CA_COUNTRY = JSON.stringify(CA_COUNTRY) == '{}' ? '-' : CA_COUNTRY;
        this.CA_PINCODE = JSON.stringify(CA_PINCODE) == '{}' ? '-' : CA_PINCODE;

    }

}
