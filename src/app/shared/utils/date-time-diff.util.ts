export class DateTimeDiff {
    getSystemTimestamp(): number {
        return Math.floor(Date.now() / 1000);
      }
    
      getTimestampFromDateString(dateStr: string): number {
        const [datePart, timePart] = dateStr.split(' ');
        const [day, month, year] = datePart.split('/').map(Number);
        const [hours, minutes, seconds] = timePart.split(':').map(Number);
    
        const date = new Date(year, month - 1, day, hours, minutes, seconds);
        console.log(Math.floor(date.getTime() / 1000));
        
        return Math.floor(date.getTime() / 1000);
      }
    
      getTimeDifferenceWithServer(serverDateStr: string): number {
        const serverTimestamp = this.getTimestampFromDateString(serverDateStr);
        const systemTimestamp = this.getSystemTimestamp();
        return serverTimestamp - systemTimestamp;
      }
    
      getAdjustedServerTime(serverDateStr: string): string {
        const diffSeconds = this.getTimeDifferenceWithServer(serverDateStr);
        const adjustedDate = new Date(Date.now() + diffSeconds * 1000);
    
        const day = this.padZero(adjustedDate.getDate());
        const month = this.padZero(adjustedDate.getMonth() + 1);
        const year = adjustedDate.getFullYear();
    
        const hours = this.padZero(adjustedDate.getHours());
        const minutes = this.padZero(adjustedDate.getMinutes());
        const seconds = this.padZero(adjustedDate.getSeconds());
    
        return `${day}/${month}/${year}_${hours}:${minutes}:${seconds}`;
      }
    
      padZero(value: number): string {
        return value < 10 ? '0' + value : value.toString();
      }
}