import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class RestApiService {

    // Configuración de los microservicios
    private apiURL = 'http://localhost';
    private authPort = ':3000';
    private likesPort = ':3001';
    private commentsPort = ':3002';
    private postsPort = ':3003';

    // Claves de localStorage
    private jwtTokenKey = 'jwtToken';
    private usernameKey = 'usernameKey';

    // Inyecciones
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


    // ========================================
    // AUTENTICACIÓN
    // ========================================

    register(username: string, email: string, password: string): Observable<any> {
        return this.http.post<any>(
            this.apiURL + this.authPort + '/auth/register',
            { username, email, password }
        );
    }

    login(username: string, password: string): Observable<any> {
        console.log('Attempting login with username: ', username);

        return this.http.post<any>(
            this.apiURL + this.authPort + '/auth/login',
            { username, password }
        ).pipe(
            tap((response) => {
                if (response?.token) {
                    localStorage.setItem(this.jwtTokenKey, response.token);
                    localStorage.setItem(this.usernameKey, username);
                    this.isLoggedIn.set(true);
                }
            })
        );
    }

    logout(): void {
        localStorage.removeItem(this.jwtTokenKey);
        localStorage.removeItem(this.usernameKey);
        this.isLoggedIn.set(false);
        this.router.navigate(['/login']);
    }

    getUsername(): string | null {
        return localStorage.getItem(this.usernameKey);
    }


    // ========================================
    // POSTS
    // ========================================

    listPost(): Observable<any> {
        return this.http.get(
            this.apiURL + this.postsPort + '/posts/feed',
            this.headers
        );
    }

    createPost(caption: string, file: File): Observable<any> {
        const formData = new FormData();
        formData.append('caption', caption);
        formData.append('image', file);

        return this.http.post(
            this.apiURL + this.postsPort + '/posts/create-post',
            formData,
            this.headers
        );
    }

    deletePost(postId: number): Observable<any> {
        return this.http.delete(
            this.apiURL + this.postsPort + '/posts/delete-post/' + postId,
            {
                ...this.headers,
                responseType: 'text'
            }
        );
    }


    // ========================================
    // LIKES
    // ========================================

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


    // ========================================
    // COMMENTS
    // ========================================

    listComments(postId: string): Observable<any> {
        return this.http.get<any>(
            this.apiURL + this.commentsPort + `/comments/list/${postId}`,
            this.headers
        );
    }

    createComment(postId: string, commentText: string): Observable<any> {
        console.log(`Creating comment ${commentText} to post with ID: ${postId}`);

        return this.http.post(
            this.apiURL + this.commentsPort + `/comments/create/${postId}`,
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

    deleteComment(commentId: number): Observable<any> {
        return this.http.delete(
            this.apiURL + this.commentsPort + '/comments/delete/' + commentId,
            {
                ...this.headers,
                responseType: 'text'
            }
        );
    }
}