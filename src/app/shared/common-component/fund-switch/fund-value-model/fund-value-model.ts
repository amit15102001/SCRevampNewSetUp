export class FundValueModel {
  FUNDNAME: string;
  UNITS: string;
  NAV: string;
  VALUE: number;

  constructor(
    FUNDNAME: string = "",
    UNITS: string = "",
    NAV: string = "",
    VALUE: string = "",
  ) {
    this.FUNDNAME = FUNDNAME ? this.formatFundName(FUNDNAME) : "";
    this.UNITS = UNITS ? String(Math.round(Number(UNITS) * 100) / 100) : "";
    this.NAV = NAV ? String(this.formatNAV(NAV)) : "";
    this.VALUE = VALUE ? this.formatFundValue(VALUE) : 0;
  }

  formatFundName(FUNDNAME: string): string {
    try {
      if (FUNDNAME.toLowerCase().startsWith("fn")) {
        return FUNDNAME.substring(6);
      }
    } catch (error) {}
    return FUNDNAME;
  }

  formatNAV(nav: string) {
    if (nav?.toLowerCase() == "infinity") {
      return 0;
    }
    return Math.round(Number(nav) * 100) / 100;
  }

  formatFundValue(fundValue: string): number {
    let VALUE = Math.round(Number(fundValue) * 100) / 100;
    if (VALUE == undefined) {
      VALUE = 0;
    }
    return VALUE;
  }
}
