import { DynamicModule, Module, Provider, Type } from "@nestjs/common";

@Module({})
export class BaseDomainModule {
  static register(name: string): DynamicModule {
    const token = `${name.toUpperCase()}_SERVICE`;
    const provider: Provider = {
      provide: token,
      useValue: { domain: name }
    };

    return {
      module: BaseDomainModule as Type<unknown>,
      providers: [provider],
      exports: [provider]
    };
  }
}
