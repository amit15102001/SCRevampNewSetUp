import { Injectable } from "@angular/core";
import moment from "moment";

@Injectable({
  providedIn: "root",
})
export class DateMethodsService {
  ddMMMyyyy_withSlash = "DD-MMM-YYYY";

  constructor() { }

  getDiffInDays(date1: any, date2: any) {
    var start = moment(date1);
    var end = moment(date2);
    return end.diff(start, "days");
  }

  getDDMMFromMMDDFormat(birthday: any) {
    var datesArr: any = "";
    if (birthday.includes("-")) {
      datesArr = birthday.split("-");
    } else if (birthday.includes("/")) {
      datesArr = birthday.split("/");
    }
    var temp = datesArr[0];
    datesArr[0] = datesArr[1];
    datesArr[1] = temp;
    return datesArr[0] + "/" + datesArr[1] + "/" + datesArr[2];
  }

  // date to be passed as yyyy-mm-dd / yyyy/mm/dd
  // output will be mm-dd-yyyy
  getDDMMFromYYYYMMDDFormat(birthday: any) {
    var datesArr: any = "";
    if (birthday.includes("-")) {
      datesArr = birthday.split("-");
    } else if (birthday.includes("/")) {
      datesArr = birthday.split("/");
    }
    // var temp = datesArr[0];
    // datesArr[0] = datesArr[1];
    // datesArr[1] = temp;
    return datesArr[1] + "/" + datesArr[2] + "/" + datesArr[0];
  }

  dateDDFullMonthYYYY(date: any) {
    var arrDate = date.split("-");
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const shortMonthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    if (arrDate != null) {
      var index;
      if (arrDate[1] != null) {
        index = shortMonthNames.indexOf(arrDate[1]);
        return arrDate[0] + "-" + monthNames[index] + "-" + arrDate[2];
      } else {
        return arrDate[0] + "-" + arrDate[1] + "-" + arrDate[2];
      }
    }
    return true;
  }

  dateDDShortMonthYYYY(date: any) {
    var arrDate;
    if (date.includes("-")) arrDate = date.split("-");
    else arrDate = date.split("/");

    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const shortMonthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    if (arrDate != null) {
      var index;
      if (arrDate[1] != null) {
        index = monthNames.indexOf(arrDate[1]);
        return arrDate[0] + "-" + shortMonthNames[index] + "-" + arrDate[2];
      } else {
        return arrDate[0] + "-" + arrDate[1] + "-" + arrDate[2];
      }
    }
    return false;
  }

  getAgeFromBirthdate(date: any) {
    var a = moment();
    var b = moment(date);
    var diff = a.diff(b, "y");
    return diff;
  }

  getTodayInMMDDYYYY() {
    var today = new Date();
    var dd: any = today.getDate();
    var mm: any = today.getMonth() + 1;

    var yyyy = today.getFullYear();
    if (dd < 10) {
      dd = "0" + dd;
    }
    if (mm < 10) {
      mm = "0" + mm;
    }
    return mm + "-" + dd + "-" + yyyy;
  }

  getTodayInDDMMYYYY1() {
    var today = new Date();
    var dd: any = today.getDate();
    var mm: any = today.getMonth() + 1;

    var yyyy = today.getFullYear();
    if (dd < 10) {
      dd = "0" + dd;
    }
    if (mm < 10) {
      mm = "0" + mm;
    }
    return dd + "-" + mm + "-" + yyyy;
  }

  formatDateFullMonth(date: any) {
    var arrDate: any = "";
    if (date.includes("-")) {
      arrDate = date.split("-");
    } else if (date.includes("/")) {
      arrDate = date.split("/");
    }

    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    if (arrDate != null) {
      var index;
      if (arrDate[1] != null) {
        return (
          arrDate[0] +
          "-" +
          monthNames[Number(arrDate[1]) - 1] +
          "-" +
          arrDate[2]
        );
      } else {
        return arrDate[1] + "/" + arrDate[0] + "/" + arrDate[2];
      }
    }
    return;
  }

  getMMDDYYYY(date: string | null | undefined) {
    if (date == undefined || date == null || date == "") return "";

    var arrDate = date.split("-");
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    if (arrDate != null) {
      var index;
      if (arrDate[1] != null) {
        index = monthNames.indexOf(arrDate[1]) + 1;

        var month: any = "";
        if (index < 10) {
          month = "0" + index;
        } else {
          month = index;
        }
        return month + "/" + arrDate[0] + "/" + arrDate[2];
      } else {
        return arrDate[1] + "/" + arrDate[0] + "/" + arrDate[2];
      }
    }
    return;
  }

  //input 2023-05(month)-12 to 12-May-2023
  dateFormat(date: any) {
    var monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    var dateFormated = new Date(date);
    return (
      dateFormated.getDate() +
      "-" +
      monthNames[dateFormated.getMonth()] +
      "-" +
      dateFormated.getFullYear()
    );
  }

  convertDate(dateString: any) {
    var p = dateString.split(/\D/g);
    return [p[2], p[1], p[0]].join("-");
  }

  // Description - to get only required date & eliminate timestamp from date string
  // Author - Vaishali
  getFormatedDate(timeStampDate: any) {
    const dateArr = timeStampDate ? timeStampDate?.split("T") : [""];
    return dateArr[0];
  }

  convert12HrsFormat(time: any) {
    // Check correct time format and split into components
    time = time
      .toString()
      .match(/^([01]\d|2[0-3])(:)([0-5]\d)(:[0-5]\d)?$/) || [time];

    if (time.length > 1) {
      // If time format correct
      time = time.slice(1); // Remove full string match value
      time[5] = +time[0] < 12 ? "AM" : "PM"; // Set AM/PM
      time[0] = +time[0] % 12 || 12; // Adjust hours
    }
    return time.join(""); // return adjusted time or original string
  }

  convert24HrsFormat(time: any) {
    var time = time;
    var hours = Number(time.match(/^(\d+)/)[1]);
    var minutes = Number(time.match(/:(\d+)/)[1]);
    var AMPM = time.match(/\s(.*)$/)[1];
    if (AMPM == "PM" && hours < 12) hours = hours + 12;
    if (AMPM == "AM" && hours == 12) hours = hours - 12;
    var sHours = hours.toString();
    var sMinutes = minutes.toString();
    if (hours < 10) sHours = "0" + sHours;
    if (minutes < 10) sMinutes = "0" + sMinutes;
    return sHours + ":" + sMinutes;
  }

  //date To be Passed 1969-06-10
  dateDDShortMonthYYYYFromYYYYMMDD(date: any) {
    if (!date) return "";

    let arrDate: string[] | null = null;

    if (date.includes("-")) {
      arrDate = date.split("-");
    } else if (date.includes("/")) {
      arrDate = date.split("/");
    }

    if (!arrDate || arrDate.length < 3) {
      return "";
    }

    const shortMonthNames = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    const year = arrDate[0];
    const month = arrDate[1];
    const day = arrDate[2];

    if (month) {
      return `${day}-${shortMonthNames[Number(month) - 1]}-${year}`;
    }

    return `${year}-${month}-${day}`;
  }

  // from 21-AUG-2022 21-08-2022
  convert_DDMMMYYYY_YYYYMMDD(date: string) {
    let formattedDate: any = moment(new Date(date)).format("YYYY-MM-DD");
    return formattedDate;
  }

  //---------Added by Kiran---------------------//
  formatDate(date: any) {
    var d = new Date(date),
      month = "" + (d.getMonth() + 1),
      day = "" + d.getDate(),
      year = d.getFullYear();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    return [year, month, day].join("-");
  }

  convert_YYYYMMDD_DDMMYYYY(date: any) {
    const arrDate = date?.split("-");
    return arrDate[2] + "-" + arrDate[1] + "-" + arrDate[0];
  }

  dateFormatUsingSlice(date: any) {
    return date.slice(0, 2) + "-" + date.slice(2, 4) + "-" + date.slice(4);
  }

  formatTime(time: any) {
    return time.slice(0, 2) + ":" + time.slice(2, 4) + ":" + time.slice(4);
  }

  MMDDYYtoDDMMYYWithDashFormat(inputDate: any) {
    // Split the input date string into components
    const dateComponents = inputDate.split("-");

    // Make sure there are three components (MM, DD, YYYY)
    if (dateComponents.length !== 3) {
      return "Invalid date format";
    }

    // Reorder the components to DD-MM-YYYY
    const formattedDate = `${dateComponents[1]}-${dateComponents[0]}-${dateComponents[2]}`;

    return formattedDate;
  }

  // 2025-02-28T00:00:00+05:30 to the format 28-FEB-2025
  formatDatetoDDMonthYYYY(dateString: string): string {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN",
      "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  }
}
