// Imports NestJS's decorator for registering this class as a provider.
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

// Describes the fields and types that every user object must contain.
interface User{
    id: number;
    name: string;
    email?: string;
}

// Makes UserService available for dependency injection in the UserModule.
@Injectable()
export class UserService {
    // Stores the users in memory while the application is running.
    private users: User[] = [
            {id: 1, name: 'johne', email: 'john@gmail.com'},
            {id: 2, name: 'ali', email: 'ali@gmail.com'},
        ];
    private readonly logger = new Logger(UserService.name);

    // Returns all users or only users whose names match the search text.
    findAllUsers(name: string = ''){
        // Return the complete list when no name was provided.
        if (!name) {
            return this.users;
        }

        this.logger.log('Finding all users');

        // Filter users using a case-insensitive partial name match.
        return this.users.filter((user) =>
            user.name.toLowerCase().includes(name.toLowerCase()),
        );
    }

    // Returns one user by ID or throws an error when the user does not exist.
    findOneUser(id: number): User {
        const user = this.users.find((user) => user.id === id);

        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        this.logger.log(`Finding user ${id}`);

        return user;
    }

    // Creates a new user, assigns the next available ID, and stores it in memory.
    createUser(dto: CreateUserDto): User {
        const user: User = {
            id: this.users.length > 0
                ? Math.max(...this.users.map((existingUser) => existingUser.id)) + 1
                : 1,
            ...dto,
        };

        this.users.push(user);
        this.logger.log(`Created user with id ${user.id}`);
        return user;
    }

    // Updates an existing user's fields and returns the updated user.
    updateUser(id: number, dto: UpdateUserDto): User {
        const user = this.findOneUser(id);
        Object.assign(user, dto);

        this.logger.log(`Updated user with id ${id}`);
        return user;
    }

    // Removes an existing user from memory and returns the removed user.
    deleteUser(id: number): User {
        const user = this.findOneUser(id);
        this.users = this.users.filter((existingUser) => existingUser.id !== id);

        this.logger.log(`Deleted user with id ${id}`);
        return user;
    }
}
