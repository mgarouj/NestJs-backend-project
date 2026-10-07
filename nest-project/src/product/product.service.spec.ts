import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../user/dto/product.entity.js';
import { ProductService } from './product.service.js';

describe('ProductService', () => {
    let service: ProductService;
    // A fake repository keeps this unit test independent of a running PostgreSQL server.
    let repository: {
        create: ReturnType<typeof vi.fn>;
        save: ReturnType<typeof vi.fn>;
    };

    beforeEach(async () => {
        repository = {
            create: vi.fn(),
            save: vi.fn(),
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ProductService,
                {
                    // getRepositoryToken(Product) is the same token used by @InjectRepository.
                    provide: getRepositoryToken(Product),
                    useValue: repository,
                },
            ],
        }).compile();

        service = module.get(ProductService);
    });

    it('creates an entity and saves it through the TypeORM repository', async () => {
        const dto = {
            title: 'Keyboard',
            description: 'Mechanical keyboard',
            price: 99.99,
        };
        const entity = { id: 1, ...dto } as Product;
        // These mocks imitate TypeORM's create() and save() methods.
        repository.create.mockReturnValue(entity);
        repository.save.mockResolvedValue(entity);

        await expect(service.create(dto)).resolves.toEqual(entity);
        expect(repository.create).toHaveBeenCalledWith(dto);
        expect(repository.save).toHaveBeenCalledWith(entity);
    });
});