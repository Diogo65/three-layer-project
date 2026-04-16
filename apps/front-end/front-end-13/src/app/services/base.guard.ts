import { Router, ActivatedRouteSnapshot } from '@angular/router';
import { LocalStorageUtils } from 'src/app/utils/localstorage';

export abstract class BaseGuard {

    private localStorageUtils = new LocalStorageUtils();

    constructor(protected router: Router){}
    
    protected validateClaims(routeAc: ActivatedRouteSnapshot) : boolean {

        if(!this.localStorageUtils.getTokenUser()){
            this.router.navigate(['/account/login/'], { queryParams: { returnUrl: this.router.url }});
        }  

        // Obtém o usuário logado
        let user = this.localStorageUtils.getUser();

        let claim: any = routeAc.data[0];
        // Se a claim não for undefined, verifica se o usuário tem a claim necessária para acessar a rota
        if (claim !== undefined) {
            let claim = routeAc.data[0]['claim'];

            if (claim) {
                if (!user.claims) {
                    this.navigateAccessDenied();
                }
                
                let userClaims = user.claims.find(x => x.type === claim.name);
                
                if(!userClaims){
                    this.navigateAccessDenied();
                }
                
                let valoresClaim = userClaims.value as string;

                if (!valoresClaim.includes(claim.value)) {
                    this.navigateAccessDenied();
                }
            }
        }

        return true;  
    }

    private navigateAccessDenied() {
        this.router.navigate(['/access-denied']);
    }    
}