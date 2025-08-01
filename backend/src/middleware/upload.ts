import multer from 'multer';

export const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (_req, file, cb) => {
    const ext = file.originalname.split('.').pop();
    if (['csv','xlsx'].includes(ext!)) cb(null, true);
    else cb(new Error('Somente CSV ou XLSX'), false);
  }
});
