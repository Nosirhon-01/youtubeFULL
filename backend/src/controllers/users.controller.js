import usersService from "../../services/users.service.js";

class UserController {
  async register(req, res, next) {
    try {
      const data = await usersService.register(req.body, req.files);
      if (data) {
        return res.json(data);
      }
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const data = await usersService.login(req.body);
      if (data) {
        return res.json(data);
      }
    } catch (error) {
      next(error);
    }
  }

  async getAllUsers(req, res, next) {
    try {
      const data = await usersService.getAllUsers();
      return res.json(data);
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();
