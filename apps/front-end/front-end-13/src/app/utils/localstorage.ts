export class LocalStorageUtils {
    
    public getUser() {
        return JSON.parse(localStorage.getItem('app.user'));
    }

    public saveLocalUserData(response: any) {
        this.saveUserToken(response.accessToken);
        this.saveUser(response.userToken);
    }

    public clearLocalUserData() {
        localStorage.removeItem('app.token');
        localStorage.removeItem('app.user');
    }

    public getTokenUser(): string {
        return localStorage.getItem('app.token');
    }

    public saveUserToken(token: string) {
        localStorage.setItem('app.token', token);
    }

    public saveUser(user: string) {
        localStorage.setItem('app.user', JSON.stringify(user));
    }

}