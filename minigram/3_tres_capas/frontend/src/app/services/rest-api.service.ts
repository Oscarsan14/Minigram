import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class RestApiService {

    private apiURL = 'http://localhost:3000';
    private apiPort = ":3000" // Port for the api
    private likesPort = ":3001" // Port for the likes
    private jwtTokenKey = 'jwtToken';
    private usernameKey = 'usernameKey';

    private router = inject(Router);
    private http = inject(HttpClient);

    isLoggedIn = signal<boolean>(false);

    // Headers con el token actualizado
    private get headers() {
        return {
            headers: {
                Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}`
            }
        };
    }

    // Register
    register(username: string, email: string, password: string): Observable<any> {
        return this.http.post<any>(
            this.apiURL + this.apiPort + '/auth/register',
            { username, email, password }
        );
    }

    // Login
    login(username: string, password: string): Observable<any> {
        console.log('Attempting login with username: ', username);

        return this.http.post<any>(
            this.apiURL + this.apiPort + '/auth/login',
            { username, password }
        ).pipe(
            tap((Response) => {
                if (Response?.token) {
                    localStorage.setItem(this.jwtTokenKey, Response.token);
                    localStorage.setItem(this.usernameKey, username);
                    this.isLoggedIn.set(true);
                }
            })
        );
    }

    // Logout
    logout(): void {
        localStorage.removeItem(this.jwtTokenKey);
        localStorage.removeItem(this.usernameKey);
        this.isLoggedIn.set(false);
        this.router.navigate(['/login']);
    }

    getUsername(): string | null {
        return localStorage.getItem(this.usernameKey);
    }

    // Posts
    listPost(): Observable<any> {
        return this.http.get(
            this.apiURL + this.apiPort + '/posts/feed',
            this.headers
        );
    }

    // Comments
    listComments(postId: string): Observable<any> {
        return this.http.get<any>(
            `${this.apiURL + this.apiPort}/comments/list/${postId}`,
            this.headers
        );
    }

    deleteComment(commentId: number): Observable<any> {
        return this.http.delete(
            this.apiURL + this.apiPort + '/comments/delete/' + commentId,
            {
                ...this.headers,
                responseType: 'text'
            }
        );
    }

    createComment(postId: string, commentText: string): Observable<any> {
        console.log(`Creating comment ${commentText} to post with ID: ${postId}`);

        return this.http.post(
            this.apiURL + this.apiPort + `/comments/create/${postId}`,
            {
                post_id: postId,
                comment: commentText
            },
            {
                ...this.headers,
                responseType: 'text'
            }
        );
    }

    // Likes
    countLikes(postId: number): Observable<any> {
        return this.http.get(
            this.apiURL + this.likesPort + `/likes/count/${postId}`,
            this.headers
        );
    }

    switchLike(postId: number): Observable<any> {
        return this.http.get(
            this.apiURL + this.likesPort + `/likes/switch-like/${postId}`,
            {
                ...this.headers,
                responseType: 'text'
            }
        );
    }
    checkLike(postId: number): Observable<boolean> {
        return this.http.get<boolean>(
            this.apiURL + this.likesPort + `/likes/doILike/${postId}`,
            this.headers
        );
    }

    createPost(caption: string, file: File): Observable<any> {
        const formData = new FormData();
        formData.append('caption', caption);
        formData.append('image', file);

        return this.http.post(
            this.apiURL + this.apiPort + '/posts/create-post',
            formData,
            this.headers
        );
    }


    deletePost(postId: number): Observable<any> {
        return this.http.delete(
            this.apiURL + this.apiPort + '/posts/delete-post/' + postId,
            {
                ...this.headers,
                responseType: 'text'
            }
        );
    }

}
