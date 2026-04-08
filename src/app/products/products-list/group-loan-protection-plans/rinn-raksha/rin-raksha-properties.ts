export class RinnRakshaProperties {
  loanTypeList = ["Home Loan", "Personal Loan", "Vehicle Loan", "Education Loan"]

  product_code = '70B';

  minAge_HomeLoan = 18;
  minAge_PersonalLoan = 18;
  minAge_VehicleLoan = 18;
  minAge_EducationLoan = 16;
  minAge_PersonalLoan_HomeLoanEquity = 18;
  maxAge_HomeLoan = 67;
  maxAge_PersonalLoan = 65;
  maxAge_VehicleLoan = 65;
  maxAge_EducationLoan = 65;
  maxAge_PersonalLoan_HomeLoanEquity = 67;
  serviceTaxJkResident = 0.126;
  SBCServiceTaxJkResident = 0.00;
  KKCServiceTaxJkResident = 0.00;
  serviceTax = 0.14;
  SBCServiceTax = 0.005;
  KKCServiceTax = 0.005;

  minLoanAmt = 10000;
  maxEducationLoanAmtForStaff = 150000000;
  maxHomeLoanAmt = 50000000;

  minPersonalLoanEquityMortage = 50000;
  maxPersonalLoanEquity = 200000000;
  maxPersonalLoanMortage = 10000000;
  maxPersonalLoan = 20000000;
  maxVehicleLoan = 5000000;

  loanTypeList1 = [
    {
      value: 0,
      title: "Home Loan",
      showLoanSubcategory: false,
      showCoBorrowerOption: true,
      numberOfCoBorrowersAllowed: 3,
      showPremiumPayingTerm: false,
      subCategoryList: [
        {
          value: -1,
          subCategoryTitle: ""
        }
      ]
    },
    {
      value: 1,
      title: "Personal Loan",
      showLoanSubcategory: true,
      showCoBorrowerOption: true,
      numberOfCoBorrowersAllowed: 3,
      showPremiumPayingTerm: false,

    },
    {
      value: 2,
      title: "Vehicle Loan",
      showLoanSubcategory: false,
      showCoBorrowerOption: true,
      numberOfCoBorrowersAllowed: 2,
      showPremiumPayingTerm: false,
      subCategoryList: [
        {
          value: -1,
          subCategoryTitle: ""
        }
      ]
    },
    {
      value: 3,
      title: "Education Loan",
      showLoanSubcategory: false,
      showCoBorrowerOption: false,
      numberOfCoBorrowersAllowed: 1,
      showPremiumPayingTerm: false,
      subCategoryList: [
        {
          value: -1,
          subCategoryTitle: ""
        }
      ]
    }
  ];

  subCategoryList = ["Personal Loan", "Mortgage Loan", "Home Loan Equity"];


  staffInterestRateRange = [
    {
      //Staff Home Loan Interest Range
      loan: "Home Loan",
      interestRateRange: [
        {
          value: 0,
          interestRateString: "Between 6.00% to 8.00%",
          coverInterestRate: 8.00
        },
        {
          value: 1,
          interestRateString: "Between 8.50% to 11.50%",
          coverInterestRate: 11.50

        }
      ]
    },
    {
      //Staff Personal Loan Interest Range
      loan: "Personal Loan",
      interestRateRange: [
        {
          value: 0,
          interestRateString: "Between 7.00% to 10.00%",
          coverInterestRate: 10.00
        },
        {
          value: 1,
          interestRateString: "Between 14.00% to 16.99%",
          coverInterestRate: 17.00
        },
        {
          value: 2,
          interestRateString: "Between 17.00% to 20.00%",
          coverInterestRate: 20.00
        }
      ]
    },
    {
      //Staff Vehicle Loan Interest Range
      loan: "Vehicle Loan",
      interestRateRange: [
        {
          value: 0,
          interestRateString: "Between 7% to 10%(New Auto Loan)",
          coverInterestRate: 10.00
        },
        {
          value: 1,
          interestRateString: "Between 7% to 10%(Used Auto Loan)",
          coverInterestRate: 10.00
        },
        {
          value: 2,
          interestRateString: "Between 7% to 10%(Two Wheelers Loan)",
          coverInterestRate: 10.00
        },
        {
          value: 3,
          interestRateString: "Between 10.25% to 14%(New Auto Loan)",
          coverInterestRate: 14.00
        },
        {
          value: 4,
          interestRateString: "Between 15% to 18%(Used Auto Loan)",
          coverInterestRate: 18.00
        },
        {
          value: 5,
          interestRateString: "Between 15% to 18%(Two Wheelers Loan)",
          coverInterestRate: 18.00
        }
      ]
    },
    {
      //Staff Education Loan Interest Range
             loan: "Education Loan", 

      interestRateRange: [
        {
          value: 0,
          interestRateString: "Between 7.00% to 10.00%",
          coverInterestRate: 10.00
        },
        {
          value: 1,
          interestRateString: "Between 12.00% to 15.00%",
          coverInterestRate: 15.00
        }
      ]
    }
  ];


  nonStaffInterestRateRange = [
    {
      //Non-Staff Home Loan Interest Range
      loan: "Home Loan",
      interestRateRange: [
        {
          value: 0,
          // interestRateString: "Between 08.00% to 08.49%",
          interestRateString: "Between 06.00% to 08.49%",
          coverInterestRate: 8.49
        },
        {
          value: 1,
          interestRateString: "Between 8.50% to 11.50%",
          coverInterestRate: 11.50

        }
        // ,
        // {
        //   value: 2,
        //   interestRateString: "Between 11.50% to 12.75%",
        //   coverInterestRate:   12.75
        // }
      ]
    },
    {
      //Non-Staff Vehicle Loan Interest Range
      loan: "Vehicle Loan",
      interestRateRange: [
        {
          value: 0,
          interestRateString: "Between 10.25% to 14%(New Auto Loan)",
          coverInterestRate: 14.00
        },
        {
          value: 1,
          interestRateString: "Between 15% to 18%(Used Auto Loan)",
          coverInterestRate: 18.00
        },
        {
          value: 2,
          interestRateString: "Between 15% to 18%(Two Wheelers Loan)",
          coverInterestRate: 18.00
        },
        {
          value: 3,
          interestRateString: "Between 10.25% to 14%(Combo Vehicle Loan)",
          coverInterestRate: 14.00
        },
        {
          value: 4,
          interestRateString: "Between 8.50% to 10.24%(New Auto Loan)",
          coverInterestRate: 10.24
        }
      ]
    },
    {
      //Non-Staff Education Loan Interest Range
      loan: "Education Loan",
      interestRateRange: [
        {
          value: 0,
          interestRateString: "Between 09.00% to 11.50%",
          coverInterestRate: 11.50
        },
        {
          value: 1,
          interestRateString: "Between 11.51% to 15.00%",
          coverInterestRate: 15.00
        }
      ]
    }
  ];
  nonStaffPersonalLoan = [
    {
      value: "Personal Loan",
      interestRateRange: [{
        interestRateString: "Between 7.75% to 10.75%",
        coverInterestRate: 10.75
      },
      {
        value: 1,
        interestRateString: "Between 10.76% to 13.75%",
        coverInterestRate: 13.75
      },
      {
        value: 2,
        interestRateString: "Between 13.76% to 16.99%",
        coverInterestRate: 16.99
      },
      {
        value: 3,
        interestRateString: "Between 17.00% to 20.00%",
        coverInterestRate: 20.00

      }
      ]

    },
    {
      value: "Mortgage Loan",
      interestRateRange: [{
        value: 0,
        interestRateString: "Between 14.00% to 16.99%",
        coverInterestRate: 17.00

      },
      {
        value: 1,
        interestRateString: "Between 17.00% to 20.00%",
        coverInterestRate: 20.00

      }
      ]
    },
    {
      value: "Home Loan Equity",
      interestRateRange: [{
        value: 0,
        interestRateString: "Between 10.00% to 12.99%",
        coverInterestRate: 13.00

      },
      {
        value: 1,
        interestRateString: "Between 13.00% to 16.00%",
        coverInterestRate: 16.00

      }
      ]
    }
  ]

  coBorrowerOptionsList = [
    {
      value: 'Home Loan',
      coBorrowerList: ['Only Primary Borrower', '2 Co-Borrowers', '3 Co-Borrowers']
    },
    {
      value: 'Personal Loan',
      coBorrowerList: ['Only Primary Borrower', '2 Co-Borrowers', '3 Co-Borrowers']
    },
    {
      value: 'Vehicle Loan',
      coBorrowerList: ['Only Primary Borrower', '2 Co-Borrowers']
    },
  ];

  minMoratoriumEducationLoan = 3;
  maxMoratoriumEducationLoan = 72;
  minMoratoriumHomeLoan_Staff = 3;
  maxMoratoriumHomeLoan_Staff = 36;
  minMoratoriumHomeLoan_NonStaff = 3;
  maxMoratoriumHomeLoan_NonStaff = 48;
}
