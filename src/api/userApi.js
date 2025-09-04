export default {
  async getUser(usuario) {
    const response = await fetch(`https://api.github.com/users/${usuario}`);
    const data = await response.json();
    return data
  }
}