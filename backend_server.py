import http.server
import json
import urllib.request
import urllib.error
import sys

PORT = 5001

class ContactAPIHandler(http.server.BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        # Handle CORS preflight requests from localhost browser
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_POST(self):
        if self.path == "/api/contact":
            content_length = int(self.headers.get("Content-Length", 0))
            post_data = self.rfile.read(content_length)
            
            try:
                # Parse incoming form payload
                payload = json.loads(post_data.decode("utf-8"))
                print(f"[Backend] Received submission for: {payload.get('First Name')} {payload.get('Last Name')}")
                
                # Perform the server-to-server post to FormSubmit
                req = urllib.request.Request(
                    "https://formsubmit.co/ajax/anjalimasr28s@gmail.com",
                    data=json.dumps(payload).encode("utf-8"),
                    headers={
                        "Content-Type": "application/json",
                        "Accept": "application/json, text/plain, */*",
                        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                        "Accept-Language": "en-US,en;q=0.9",
                        "Referer": "http://localhost:8080/",
                        "Origin": "http://localhost:8080"
                    },
                    method="POST"
                )
                
                with urllib.request.urlopen(req) as response:
                    res_body = response.read().decode("utf-8")
                    print(f"[Backend] FormSubmit response: {res_body}")
                
                # Send successful response back to frontend React-Start client
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.send_header("Access-Control-Allow-Origin", "*")
                self.end_headers()
                self.wfile.write(json.dumps({"success": True, "message": "Inquiry delivered successfully"}).encode("utf-8"))
                
            except urllib.error.HTTPError as e:
                err_msg = e.read().decode("utf-8")
                print(f"[Backend] HTTP Error from FormSubmit: {e.code} - {err_msg}")
                self.send_error_response(502, f"Upstream error: {err_msg}")
            except Exception as e:
                print(f"[Backend] Error processing request: {str(e)}")
                self.send_error_response(500, str(e))
        else:
            self.send_error_response(404, "Not Found")

    def send_error_response(self, code, message):
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(json.dumps({"success": False, "error": message}).encode("utf-8"))

def run_server():
    server_address = ("", PORT)
    httpd = http.server.HTTPServer(server_address, ContactAPIHandler)
    print(f"\nASC Contact API Server is running locally on http://localhost:{PORT}")
    print("Press Ctrl+C to stop.\n")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping backend API server...")
        sys.exit(0)

if __name__ == "__main__":
    run_server()
