import time
import logging
from starlette.middleware.base import BaseHTTPMiddleware

logging.basicConfig(level=logging.INFO)

class LoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request, call_next):
        start_time = time.time()

        response = await call_next(request)

        process_time = time.time() - start_time
        logging.info(f"{request.method} {request.url.path} completed in {process_time:.4f}s")

        response.headers["X-Process-Time"] = str(process_time)
        return response
