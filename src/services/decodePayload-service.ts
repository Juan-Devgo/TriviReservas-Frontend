private decodePayload(token: string): any {
  try {
    const payload = token.split(".")[1];
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

private getPayload(): any {
  const token = this.getToken();
  return token ? this.decodePayload(token) : null;
}

public getUserId(): string {
  return this.getPayload()?.sub || "";
}

public getRole(): string {
  return this.getPayload()?.role || "";
}