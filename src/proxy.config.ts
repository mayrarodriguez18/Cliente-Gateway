import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { createProxyMiddleware } from 'http-proxy-middleware';

@Module({})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(
        createProxyMiddleware({
          target: 'http://localhost:3001', 
          changeOrigin: true,
          pathRewrite: {
            '^/api/files': '', 
          },
        }),
      )
      .forRoutes('api/files'); 
  }
}