import express from "express";
import {
  auhtrbksdatasctnapiUrl,
  blogdataapiUrl,
  brndngflyrsdataapiUrl,
  brndngpstrflyrsindiimgapiUrl,
  chrchflyrsdataapiUrl,
  chrchpstrflyrsindiimgapiUrl,
  ckieUrl,
  clbrstrntflyrsdataapiUrl,
  clbsrstrntpstrflyrsindiimgapiUrl,
  cnrsatnsapiUrl,
  designimgsapiUrl,
  dgtlartalldataUrl,
  dtmtndataapiUrl,
  gnrlflyrsdataapiUrl,
  gnrlpstrflyrsindiimgapiUrl,
  grphcdsgncrshcursrgstrtnapiUrl,
  grphcsdsgndataapiUrl,
  grphcsdsgndatasctnapiUrl,
  orderapiUrl,
  prtfloimgsapiUrl,
  prtfloimgsnamesapiUrl,
  rcntpstrflyrsindiimgapiUrl,
  rprtissueapiUrl,
  rvwsggtnsboxapiUrl,
  shwrmdwnlddaiss1pdfUrl,
  sprtsflyrsdataapiUrl,
  sprtspstrflyrsindiimgapiUrl,
  srchddataapiUrl,
  thmbnlpstrflyrsindiimgapiUrl,
  thmbnlsflyrsdataapiUrl,
  ytchnnldataUrl,
} from "../controllers/api.controller.js";

const router = express.Router();

router.get("/dtmtndataapi", dtmtndataapiUrl);
router.get("/cnrsatnsapi", cnrsatnsapiUrl);
router.get("/prtfloimgsnamesapi", prtfloimgsnamesapiUrl);
router.get("/prtfloimgsapi/:id", prtfloimgsapiUrl);
router.get("/blogdataapi", blogdataapiUrl);
router.post("/srchddataapi", srchddataapiUrl);
router.get("/grphcsdsgndataapi", grphcsdsgndataapiUrl);
router.get("/gnrlflyrsdataapi", gnrlflyrsdataapiUrl);
router.get("/chrchflyrsdataapi", chrchflyrsdataapiUrl);
router.get("/clbrstrntflyrsdataapi", clbrstrntflyrsdataapiUrl);
router.get("/sprtsflyrsdataapi", sprtsflyrsdataapiUrl);
router.get("/brndngflyrsdataapi", brndngflyrsdataapiUrl);
router.get("/thmbnlsflyrsdataapi", thmbnlsflyrsdataapiUrl);
router.get("/grphcsdsgndatasctnapi", grphcsdsgndatasctnapiUrl);
router.get("/rcntpstrflyrsindiimgapi/:id", rcntpstrflyrsindiimgapiUrl);
router.get("/gnrlpstrflyrsindiimgapi/:id", gnrlpstrflyrsindiimgapiUrl);
router.get("/chrchpstrflyrsindiimgapi/:id", chrchpstrflyrsindiimgapiUrl);
router.get(
  "/clbsrstrntpstrflyrsindiimgapi/:id",
  clbsrstrntpstrflyrsindiimgapiUrl,
);
router.get("/sprtspstrflyrsindiimgapi/:id", sprtspstrflyrsindiimgapiUrl);
router.get("/brndngpstrflyrsindiimgapi/:id", brndngpstrflyrsindiimgapiUrl);
router.get("/thmbnlpstrflyrsindiimgapi/:id", thmbnlpstrflyrsindiimgapiUrl);
router.get("/auhtrbksdatasctnapi", auhtrbksdatasctnapiUrl);
router.post("/ckieurl", ckieUrl);
router.get("/ytchnnldata", ytchnnldataUrl);
router.get("/shwrmdwnlddaiss1pdf", shwrmdwnlddaiss1pdfUrl);
router.get("/dgtlartalldata", dgtlartalldataUrl);
router.get("/orderapi", orderapiUrl);
router.post("/rprtissueapi", rprtissueapiUrl);
router.post("/rvwsggtnsboxapi", rvwsggtnsboxapiUrl);
router.post("/grphcdsgncrshcursrgstrtnapi", grphcdsgncrshcursrgstrtnapiUrl);
router.post("/designimgsapi", designimgsapiUrl);

export default router;
