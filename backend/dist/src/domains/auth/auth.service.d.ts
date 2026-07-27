export declare class AuthService {
    login(email: string, password: string): Promise<{
        access_token: string;
        user: {
            email: string;
        };
    }>;
    register(email: string, password: string): Promise<{
        message: string;
        user: {
            email: string;
        };
    }>;
}
