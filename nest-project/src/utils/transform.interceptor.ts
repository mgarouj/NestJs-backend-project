// An interceptor is a class that can run code before and after a controller method.
// It can inspect or change a request, call the controller, and transform its response.
import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';

// Observable represents the asynchronous response returned by a controller.
import { Observable } from 'rxjs';

// map transforms each value emitted by an Observable without changing the request flow.
import { map } from 'rxjs/operators';

// Makes this class available for NestJS dependency injection.
@Injectable()
// NestInterceptor is the interface that identifies this class as a NestJS interceptor.
export class TransformInterceptor implements NestInterceptor {
  // Runs around the controller handler and wraps its response in a consistent format.
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Switch to the HTTP context and get the response object for the current request.
    const response = context.switchToHttp().getResponse();

    // next.handle() calls the controller method and returns its result as an Observable.
    // pipe() lets us apply operators to that result before sending it to the client.
    return next.handle().pipe(
      // map() receives the controller's returned data and creates the final response object.
      map((data) => {
        // Read the HTTP status code that will be sent to the client.
        const statusCode = response.statusCode;

        // A 2xx status code means that the request completed successfully.
        const success = statusCode >= 200 && statusCode < 300;

        // Return a standard response shape containing status, result information, and data.
        return {
          statusCode,
          success,
          // Give the client a readable message based on the request result.
          message: success ? 'Request successful' : 'Request was not successful',
          // Preserve the original data returned by the controller.
          data,
        };
      }),
    );
  }
}
