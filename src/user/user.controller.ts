import { Controller, Get, Query, Param, Post, Body, Put } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UserService } from './user.service.js';

// @Get('all')  -> GET /user/all

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}
    // Gets one user by the id provided in the URL.
    @Get(':id')
    getUserById(@Param('id') id: string){
        return { id, name: 'user' };
    }

    // Gets all users, or filters them by the optional name query parameter.
    @Get()
    getUsers(@Query('name') name: string){
        return this.userService.findAllUsers(name);
    }

    // Creates a new user using data from the request body.
    @Post()
    createUser(@Body() CreateUserDto: CreateUserDto){
        return { data: CreateUserDto, message: 'User created successfully'}
    }

    // Updates the user with the given id using data from the request body.
    @Put(':id')
    updateUser(@Param('id') id: string, @Body() UpdateUserDto: UpdateUserDto){
        return {
            data: {id, ...UpdateUserDto},
            message: 'User updated successfully',
        }
    }
}

// @Query('name') reads the `name` query parameter from requests such as GET /user?name=ali.
// @Param('id') reads the `id` route parameter from requests such as GET /user/42, where id is "42".
// @Body() reads the JSON data sent in a POST request body and passes it to createUser(), for example: { "name": "Ali" }.
