// Documentação: Este serviço é um "Singleton", o que significa que existe apenas uma
// instância dele em toda a aplicação. Ele usa o HttpClient do Angular para fazer
// requisições HTTP para a nossa API. Cada método aqui corresponde a um endpoint
// que você criou nos seus Controllers Java.
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Book, LoginCredentials, Witcher } from "../models";

@Injectable({
    providedIn: 'root'
})

export class ApiService {
    // O endereço base da nossa API Java/Spring Boot
    private apiUrl = 'http://localhost:8080/api';

    // O Angular "injeta" o HttpClient no nosso serviço através do construtor.  
    constructor(private http: HttpClient) { }

    // Corresponde ao AuthController
    login(credentials: LoginCredentials): Observable<Witcher> {
        return this.http.post<Witcher>(`${this.apiUrl}/auth/login`, credentials);
    }

    // Corresponde ao BookController
    getBooks(): Observable<Book[]> {
        return this.http.get<Book[]>(`${this.apiUrl}/books`);
    }

    // Corresponde ao BookController (vamos adicioná-lo depois, mas já deixamos aqui)
    getBookById(id: number): Observable<Book> {
        return this.http.get<Book>(`${this.apiUrl}/books/${id}`);
    }

    // Corresponde ao WitcherController
    signAsRead(witcherId: number, bookId: number): Observable<any> {
        return this.http.post<void>(`${this.apiUrl}/witcher/${witcherId}/sign-as-read/${bookId}`, {});
    }

    // Corresponde ao WitcherController
    getRanking(): Observable<Witcher[]> {
        return this.http.get<Witcher[]>(`${this.apiUrl}/witcher/ranking`);
    }

     // Método adicionado para buscar um Witcher por ID
    getWitcherById(id: number): Observable<Witcher> {
        return this.http.get<Witcher>(`${this.apiUrl}/witcher/${id}`);
    }
}