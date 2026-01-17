import fileService from "../../services/file.service.js"


class FileController {

    async craeteFile(req, res, next) {
        try {
            const data = await fileService.craeteFile(req, next)
            if (data) {
                return res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
}
export default new FileController 