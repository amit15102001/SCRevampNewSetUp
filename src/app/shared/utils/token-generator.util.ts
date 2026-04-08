import { Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";
import { CryptoService } from "../services/cypto-service/crypto.service";
import { ApiServiceService } from "../services/api-service/api-service.service";

@Injectable({providedIn: "root"})
export class TokenGenerator {
    private static instance: TokenGenerator;
    constructor(private as: ApiServiceService, private cs: CryptoService) {
        TokenGenerator.instance = this;
    }

    static generateGUID(): string {
        if ('randomUUID' in crypto) {
            console.log("crypto.randomUUID()");
            console.log(crypto.randomUUID());

            return crypto.randomUUID();
        } else {
            console.log("else");
            return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
                const r = Math.random() * 16 | 0;
                const v = c === 'x' ? r : (r & 0x3 | 0x8);
                return v.toString(16);
            });
        }
    }

    static getCurrentFormattedDate(): string {
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, '0');
        const mm = String(today.getMonth() + 1).padStart(2, '0'); // Months are zero-based
        const yyyy = today.getFullYear();

        return `${dd}/${mm}/${yyyy}`;
    }

    static generateCustomeToken(): string {
        const tokenString = environment.t_hValue;
        const tokenDate = this.getCurrentFormattedDate();
        const tokenGUID = this.generateGUID();

        return tokenString + '_' + tokenDate + '_' + tokenGUID;
    }

    static useTonken(): string {
        return TokenGenerator.instance.as.getToken();
    }

    static useDateTime(): string {
        return TokenGenerator.instance.as.getDateTime();
    }


    static encryptedGUID(): string {
        return TokenGenerator.instance.cs.encryptKey(this.generateGUID(),environment.key,environment.iv);
    }

    static encryptedTknHvalue() {
        let  strKey = environment.t_hValue; 
        return TokenGenerator.instance.cs.encryptKey(strKey,environment.key,environment.iv);
    }

    static encryptedATknHvalue() {
        let  strKey = environment.a_hValue; 
        return TokenGenerator.instance.cs.encryptKey(strKey,environment.key,environment.iv);
    }

    static generateTokenForPostAPI(): string {
        const token = TokenGenerator.useTonken();
        return  token;
    }

    static generateTokenDate() {
        let dateTime = this.useDateTime();
        let tokenDate = this.encryptedATknHvalue() + '_' + dateTime + '_' + this.encryptedGUID();
        return tokenDate;
    }
}
