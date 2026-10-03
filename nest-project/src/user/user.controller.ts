import { Controller, Get, Query, Param, Post, Body, Put, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UserService } from './user.service.js';
import { RoleGuard } from '../guard/role.guard.js';

// @Get('all')  -> GET /user/all

@Controller('user')
export class UserController {
    // Injects UserService so the controller can delegate user operations.
    constructor(private readonly userService: UserService) {}
    // Gets one user by the id provided in the URL.
    @Get(':id')
    getUserById(@Param('id', ParseIntPipe) id: number): unknown{
        return this.userService.findOneUser(id);
    }

    // Gets all users, or filters them by the optional name query parameter.
    @Get()
    getUsers(@Query('name') name: string): ReturnType<UserService['findAllUsers']>{
        return this.userService.findAllUsers(name);
    }

    // Creates a new user using data from the request body.
    @Post()
    createUser(@Body() CreateUserDto: CreateUserDto): unknown{
        return this.userService.createUser(CreateUserDto);
    }

    // Updates the user with the given id using data from the request body.
    @Put(':id')
    updateUser(@Param('id') id: string, @Body() UpdateUserDto: UpdateUserDto): unknown{
        return this.userService.updateUser(Number(id), UpdateUserDto);
    }

    // Deletes the user with the given id.
    @Delete(':id')
    @UseGuards(RoleGuard)
    deleteUser(@Param('id') id: string): unknown {
        return this.userService.deleteUser(Number(id));
    }
}

// @Query('name') reads the `name` query parameter from requests such as GET /user?name=ali.
// @Param('id') reads the `id` route parameter from requests such as GET /user/42, where id is "42".
// @Body() reads the JSON data sent in a POST request body and passes it to createUser(), for example: { "name": "Ali" }.
