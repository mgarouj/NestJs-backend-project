// Imports NestJS's decorator for registering this class as a provider.
import { Injectable } from '@nestjs/common';

// Describes the fields and types that every user object must contain.
interface User{
    id: number;
    name: string;
    email:string;
}

// Makes UserService available for dependency injection in the UserModule.
@Injectable()
export class UserService {
    // Stores the users in memory while the application is running.
    private users: User[] = [
            {id: 1, name: 'johne', email: 'john@gmail.com'},
            {id: 2, name: 'ali', email: 'ali@gmail.com'},
        ];

    // Returns all users or only users whose names match the search text.
    findAllUsers(name: string = ''){
        // Return the complete list when no name was provided.
        if (!name) {
            return this.users;
        }

        // Filter users using a case-insensitive partial name match.
        return this.users.filter((user) =>
            user.name.toLowerCase().includes(name.toLowerCase()),
        );
    }
        
}
