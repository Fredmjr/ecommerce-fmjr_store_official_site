import {
  fmjr_clndr_evnt_data,
  month_date_data,
  usr_clndr_evnt_data,
} from "../inventory_assets/data/data_components/month_date_data.js";
import { conversation } from "../inventory_assets/data/data_components/data.conversation.js";
import { faqs_data } from "../inventory_assets/data/data_components/data.faqs.js";
import imgModel from "../models/img.model.js";
import img_indiModel from "../models/img_indi.model.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { loadJsonlfile_fuc } from "../inventory_assets/data/jsonl/blog.functions.js";
import { graphics_design_categories_type } from "../inventory_assets/data/data_components/category.varaibles.data.js";
import { ytchnnlata_savetojsonlfilefuc } from "../inventory_assets/global_system_fuc/ctrgy_social_channels/ctrgy_social_channels.js";
import { where } from "sequelize";
import { issue_report_fuc } from "../inventory_assets/data/store_reports/issue_report.js";
import issue_report_model from "../models/issue_report.model.js.js";
import sggtn_box_model from "../models/suggestions.model.js";
import { sggtn_box_fuc } from "../inventory_assets/data/store_reports/sggtn_box.js";
import lessions_model from "../models/lessions.model.js";
import { lessons_nodemailer_fuc } from "../logs/lessons_logs/lessons_logs.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//events_schedules
export const dtmtndataapiUrl = async (req, res) => {
  try {
    return res.status(200).json({
      month_date_data,
      fmjr_clndr_evnt_data,
      usr_clndr_evnt_data,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//conversation
export const cnrsatnsapiUrl = async (req, res) => {
  try {
    return res.status(200).json({
      conversation,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//portoflio
export const prtfloimgsnamesapiUrl = async (req, res) => {
  const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
  try {
    const result = await imgModel.findAll({
      where: {
        site_sub_sec_group: "graphics_design",
      },
    });
    if (!result) {
      return res.status(400).json({
        erMgs: erMgs_div,
      });
    }
    const raw_results = result.map((e) => ({
      id: e.dataValues.id,
      cache_nm: `prtflo_graphics_design_${
        e.dataValues.img_filepath.match(/\/([^/]+)\.webp$/)?.[1]
      }`,
      img_filepath: e.dataValues.img_filepath,
    }));

    //organise
    const order = [
      "prtflo_graphics_design_cover_page",
      "prtflo_graphics_design_sub_cover",
      "prtflo_graphics_design_intro_page",
      "prtflo_graphics_design_page_1",
      "prtflo_graphics_design_page_2",
      "prtflo_graphics_design_page_3",
      "prtflo_graphics_design_page_4",
      "prtflo_graphics_design_end_page",
    ];
    const sorted = raw_results.sort(
      (x, y) => order.indexOf(x.cache_nm) - order.indexOf(y.cache_nm),
    );
    const fltrd_results = sorted;

    return res.status(200).json({
      fltrd_results,
    });
  } catch (error) {
    console.log(error);

    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//portfolio images - graphics design images dowload for cache
export const prtfloimgsapiUrl = async (req, res) => {
  const img_nm = req.params.id;
  try {
    const filePath = path.join(
      __dirname,
      `../public/dist/imgs/ctgry/portfolio/${img_nm}`,
    );
    console.log(filePath);
    //retur nothing but handle err in tyrcatch err on client
    if (!fs.existsSync(filePath)) {
      console.error(`img_not_found: ${img_nm}`);
      return res.status(204).end();
    }

    return res.sendFile(filePath, (err) => {
      if (err) {
        console.log(`Process interrupted or aborted img for: ${img_nm}`, err);
      }
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//all blog data
export const blogdataapiUrl = async (req, res) => {
  try {
    const items = loadJsonlfile_fuc();
    return res.status(200).json({
      data_success: true,
      blog_data: items,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//searched blog data
export const srchddataapiUrl = async (req, res) => {
  const { srchd_ttl } = req.body;
  try {
    const items = loadJsonlfile_fuc();
    const result = items.filter((item) =>
      item.data?.title?.toLowerCase().includes(srchd_ttl.trim().toLowerCase()),
    );
    console.log(result.length);
    if (!result || result.length === 0) {
      return res.status(404).json({
        erMgs: "No blog found with such title.",
      });
    } else {
    }
    return res.status(200).json({
      blog_data: result,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//salll graphics design data
export const grphcsdsgndataapiUrl = async (req, res) => {
  try {
    if (
      !graphics_design_categories_type ||
      graphics_design_categories_type.length === 0
    ) {
      return res.status(404).json({
        erMgs: "Unalbe to retrive data",
      });
    }
    console.log(graphics_design_categories_type);
    return res.status(200).json({
      grphc_dsgn_type: graphics_design_categories_type,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//graphics desgin section
//general
export const gnrlflyrsdataapiUrl = async (req, res) => {
  try {
    const results = await img_indiModel.findAll({
      where: {
        site_sub_sec_group_tag: "general",
      },
    });
    if (!results || results.length === 0) {
      return res.status(404).json({
        erMgs: "Unable to retrive content",
      });
    }
    console.log(results);
    const raw_results = results.map((e) => ({
      img_id: e.dataValues.id,
      img_cache_nm: e.dataValues.img_filepath.match(/\/([^/]+)\.webp$/)?.[1],
      img_filepath: e.dataValues.img_filepath,
    }));
    return res.status(200).json({
      raw_results,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//church
export const chrchflyrsdataapiUrl = async (req, res) => {
  try {
    const results = await img_indiModel.findAll({
      where: {
        site_sub_sec_group_tag: "church",
      },
    });
    if (!results || results.length === 0) {
      return res.status(404).json({
        erMgs: "Unable to retrive content",
      });
    }
    console.log(results);
    const raw_results = results.map((e) => ({
      img_id: e.dataValues.id,
      img_cache_nm: e.dataValues.img_filepath.match(/\/([^/]+)\.webp$/)?.[1],
      img_filepath: e.dataValues.img_filepath,
    }));
    return res.status(200).json({
      raw_results,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//club & restaurant
export const clbrstrntflyrsdataapiUrl = async (req, res) => {
  try {
    const results = await img_indiModel.findAll({
      where: {
        site_sub_sec_group_tag: "club_restaurant",
      },
    });
    if (!results || results.length === 0) {
      return res.status(404).json({
        erMgs: "Unable to retrive content",
      });
    }
    console.log(results);
    const raw_results = results.map((e) => ({
      img_id: e.dataValues.id,
      img_cache_nm: e.dataValues.img_filepath.match(/\/([^/]+)\.webp$/)?.[1],
      img_filepath: e.dataValues.img_filepath,
    }));
    return res.status(200).json({
      raw_results,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//sports
export const sprtsflyrsdataapiUrl = async (req, res) => {
  try {
    const results = await img_indiModel.findAll({
      where: {
        site_sub_sec_group_tag: "sports",
      },
    });
    if (!results || results.length === 0) {
      return res.status(404).json({
        erMgs: "Unable to retrive content",
      });
    }
    console.log(results);
    const raw_results = results.map((e) => ({
      img_id: e.dataValues.id,
      img_cache_nm: e.dataValues.img_filepath.match(/\/([^/]+)\.webp$/)?.[1],
      img_filepath: e.dataValues.img_filepath,
    }));
    return res.status(200).json({
      raw_results,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//branding
export const brndngflyrsdataapiUrl = async (req, res) => {
  try {
    const results = await img_indiModel.findAll({
      where: {
        site_sub_sec_group_tag: "branding",
      },
    });
    if (!results || results.length === 0) {
      return res.status(404).json({
        erMgs: "Unable to retrive content",
      });
    }
    console.log(results);
    const raw_results = results.map((e) => ({
      img_id: e.dataValues.id,
      img_cache_nm: e.dataValues.img_filepath.match(/\/([^/]+)\.webp$/)?.[1],
      img_filepath: e.dataValues.img_filepath,
    }));
    return res.status(200).json({
      raw_results,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//thumbnail
export const thmbnlsflyrsdataapiUrl = async (req, res) => {
  try {
    const results = await img_indiModel.findAll({
      where: {
        site_sub_sec_group_tag: "thumbnail",
      },
    });
    if (!results || results.length === 0) {
      return res.status(404).json({
        erMgs: "Unable to retrive content",
      });
    }
    console.log(results);
    const raw_results = results.map((e) => ({
      img_id: e.dataValues.id,
      img_cache_nm: e.dataValues.img_filepath.match(/\/([^/]+)\.webp$/)?.[1],
      img_filepath: e.dataValues.img_filepath,
    }));
    return res.status(200).json({
      raw_results,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//
export const grphcsdsgndatasctnapiUrl = async (req, res) => {
  try {
    //1. total poster flyers
    const results = await img_indiModel.findAll({
      where: {
        site_sub_sec_group: "posters_flyers",
      },
    });
    if (!results || results.length === 0) {
      return res.status(404).json({
        erMgs: "Unable to retrive content",
      });
    }
    //reusbale datavalues filter function
    const fltr_datavalues_fuc = (arr_obj, properties) => {
      const data = arr_obj.map((obj) =>
        Object.fromEntries(
          Object.entries(obj.dataValues).filter(([key]) =>
            properties.includes(key),
          ),
        ),
      );
      return data;
    };
    //all images array
    const all_results = await img_indiModel.findAll({
      where: {
        site_sub_sec_group: "posters_flyers",
      },
    });
    const universal_props = ["id", "site_sub_sec_group_tag", "img_filepath"];
    const incorrected_file_nm_results = fltr_datavalues_fuc(
      all_results,
      universal_props,
    );
    const fltrd_all_results = incorrected_file_nm_results.map((obj) => {
      const match = obj.img_filepath.match(/([^\/]+)(?=\.[^.]+$)/);
      return {
        ...obj,
        img_filepath: match ? match[1] : obj.img_filepath,
      };
    });
    //1. general
    const gnrl_flyrs = [
      ...new Set(
        fltrd_all_results
          .filter((obj) => obj.site_sub_sec_group_tag === "general")
          .map((obj) => obj.img_filepath),
      ),
    ];

    //2. church
    const church_flyrs = [
      ...new Set(
        fltrd_all_results
          .filter((obj) => obj.site_sub_sec_group_tag === "church")
          .map((obj) => obj.img_filepath),
      ),
    ];
    //3. Club Restaurant
    const clb_rstrnt_flyrs = [
      ...new Set(
        fltrd_all_results
          .filter((obj) => obj.site_sub_sec_group_tag === "club_restaurant")
          .map((obj) => obj.img_filepath),
      ),
    ];
    //4. sports
    const sprts_flyrs = [
      ...new Set(
        fltrd_all_results
          .filter((obj) => obj.site_sub_sec_group_tag === "sports")
          .map((obj) => obj.img_filepath),
      ),
    ];
    //5. branding
    const branding_flyrs = [
      ...new Set(
        fltrd_all_results
          .filter((obj) => obj.site_sub_sec_group_tag === "branding")
          .map((obj) => obj.img_filepath),
      ),
    ];

    //5. thumbnail
    const thumbnail_flyrs = [
      ...new Set(
        fltrd_all_results
          .filter((obj) => obj.site_sub_sec_group_tag === "thumbnail")
          .map((obj) => obj.img_filepath),
      ),
    ];

    //final. recent images
    const src_dir =
      "./public/dist/imgs/ctgry/graphics_design/posters_flyers/recent";
    const recnt_flyers = fs
      .readdirSync(src_dir)
      .filter((file) => path.extname(file).toLowerCase() === ".webp")
      .map((file) => path.parse(file).name);

    return res.status(200).json({
      all_flyers_count: results.length,
      recnt_flyers: recnt_flyers,
      clb_rstrnt_flyrs: clb_rstrnt_flyrs,
      gnrl_flyrs: gnrl_flyrs,
      church_flyrs: church_flyrs,
      sprts_flyrs: sprts_flyrs,
      branding_flyrs: branding_flyrs,
      thumbnail_flyrs: thumbnail_flyrs,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//dowload individual recent poster or flyer for cache
export const rcntpstrflyrsindiimgapiUrl = async (req, res) => {
  const img_nm = req.params.id;
  try {
    const filePath = path.join(
      __dirname,
      `../public/dist/imgs/ctgry/graphics_design/posters_flyers/recent/${img_nm}`,
    );
    console.log(filePath);
    //retur nothing but handle err in tyrcatch err on client
    if (!fs.existsSync(filePath)) {
      console.error(`img_not_found: ${img_nm}`);
      return res.status(204).end();
    }

    return res.sendFile(filePath, (err) => {
      if (err) {
        console.log(`Process interrupted or aborted img for: ${img_nm}`, err);
      }
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//dowload individual general poster or flyer for cache
export const gnrlpstrflyrsindiimgapiUrl = async (req, res) => {
  const img_nm = req.params.id;
  try {
    const filePath = path.join(
      __dirname,
      `../public/dist/imgs/ctgry/graphics_design/posters_flyers/general/${img_nm}`,
    );
    console.log(filePath);
    //retur nothing but handle err in tyrcatch err on client
    if (!fs.existsSync(filePath)) {
      console.error(`img_not_found: ${img_nm}`);
      return res.status(204).end();
    }

    return res.sendFile(filePath, (err) => {
      if (err) {
        console.log(`Process interrupted or aborted img for: ${img_nm}`, err);
      }
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//dowload individual church poster or flyer for cache
export const chrchpstrflyrsindiimgapiUrl = async (req, res) => {
  const img_nm = req.params.id;
  try {
    const filePath = path.join(
      __dirname,
      `../public/dist/imgs/ctgry/graphics_design/posters_flyers/church/${img_nm}`,
    );
    console.log(filePath);
    //retur nothing but handle err in tyrcatch err on client
    if (!fs.existsSync(filePath)) {
      console.error(`img_not_found: ${img_nm}`);
      return res.status(204).end();
    }

    return res.sendFile(filePath, (err) => {
      if (err) {
        console.log(`Process interrupted or aborted img for: ${img_nm}`, err);
      }
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//dowload individual sports poster or flyer for cache
export const sprtspstrflyrsindiimgapiUrl = async (req, res) => {
  const img_nm = req.params.id;
  try {
    const filePath = path.join(
      __dirname,
      `../public/dist/imgs/ctgry/graphics_design/posters_flyers/sports/${img_nm}`,
    );
    console.log(filePath);
    //retur nothing but handle err in tyrcatch err on client
    if (!fs.existsSync(filePath)) {
      console.error(`img_not_found: ${img_nm}`);
      return res.status(204).end();
    }

    return res.sendFile(filePath, (err) => {
      if (err) {
        console.log(`Process interrupted or aborted img for: ${img_nm}`, err);
      }
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//dowload individual sports poster or flyer for cache
export const brndngpstrflyrsindiimgapiUrl = async (req, res) => {
  const img_nm = req.params.id;
  try {
    const filePath = path.join(
      __dirname,
      `../public/dist/imgs/ctgry/graphics_design/posters_flyers/branding/${img_nm}`,
    );
    console.log(filePath);
    //retur nothing but handle err in tyrcatch err on client
    if (!fs.existsSync(filePath)) {
      console.error(`img_not_found: ${img_nm}`);
      return res.status(204).end();
    }

    return res.sendFile(filePath, (err) => {
      if (err) {
        console.log(`Process interrupted or aborted img for: ${img_nm}`, err);
      }
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//dowload individual sports poster or flyer for cache
export const thmbnlpstrflyrsindiimgapiUrl = async (req, res) => {
  const img_nm = req.params.id;
  try {
    const filePath = path.join(
      __dirname,
      `../public/dist/imgs/ctgry/graphics_design/posters_flyers/thumbnail/${img_nm}`,
    );
    console.log(filePath);
    //retur nothing but handle err in tyrcatch err on client
    if (!fs.existsSync(filePath)) {
      console.error(`img_not_found: ${img_nm}`);
      return res.status(204).end();
    }

    return res.sendFile(filePath, (err) => {
      if (err) {
        console.log(`Process interrupted or aborted img for: ${img_nm}`, err);
      }
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//dowload individual clubs & rwestaurant poster or flyer for cache
export const clbsrstrntpstrflyrsindiimgapiUrl = async (req, res) => {
  const img_nm = req.params.id;
  try {
    const filePath = path.join(
      __dirname,
      `../public/dist/imgs/ctgry/graphics_design/posters_flyers/club_restaurant/${img_nm}`,
    );
    console.log(filePath);
    //retur nothing but handle err in tyrcatch err on client
    if (!fs.existsSync(filePath)) {
      console.error(`img_not_found: ${img_nm}`);
      return res.status(204).end();
    }

    return res.sendFile(filePath, (err) => {
      if (err) {
        console.log(`Process interrupted or aborted img for: ${img_nm}`, err);
      }
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//dowload individual clubs & rwestaurant poster or flyer for cache
export const auhtrbksdatasctnapiUrl = async (req, res) => {
  const offcl_rlssd_bks = [
    {
      bk_ttl: "Encoded Truth (TTS, The Scripture is Key Uncut Edition)",
      bk_id: "3e629840-c548-418d-9f72-591eec68a6gu",
      bk_ordrid_btn: "authrbookspg_bookcrd_beeterui_bttm_rght_ordrbtn_id_0",
      bk_prvwid_btn: "authrbookspg_bookcrd_beeterui_bttm_rght_prvwbtn_id_0",
      bk_price: "K100",
      bk_format: "Hardcopy (Physical Format)",
      bk_img_nm: "through_the_scripture_the_scripture_is_key_book_cover",
      bk_img_path:
        "public/dist/imgs/ctgry/author_books/official_released_books",
      bk_img_src:
        "dist/imgs/ctgry/author_books/official_released_books/through_the_scripture_the_scripture_is_key_book_cover.webp",
      bk_dscrptn:
        "Welcome to Encoded Truth (Also titled as Through The Scripture, The Scripture is Key Uncut Edition), a concise guide to understanding the significance and power of God's written word. This document is designed to provide a brief yet impactful exploration of the scriptures, offering guidance and insight to its readers. And also provide practical guidance for spiritual growth, inspire readers to engage with God's written word. And be inspired to live a life guided by the written word",
    },
    {
      bk_ttl: "Through The Scripture, The Scripture is Key",
      bk_id: "ye629840-c548-418d-9f32-591eec6a6ht",
      bk_ordrid_btn: "authrbookspg_bookcrd_beeterui_bttm_rght_ordrbtn_id_1",
      bk_prvwid_btn: "authrbookspg_bookcrd_beeterui_bttm_rght_prvwbtn_id_1",
      bk_price: "K75",
      bk_format: "Hardcopy (Physical Format)",
      /*       bk_format: "Softcopy (Digital Format)", */
      bk_img_nm: "encoded_truth_book_coverthrough",
      bk_img_path:
        "public/dist/imgs/ctgry/author_books/official_released_books",
      bk_img_src:
        "dist/imgs/ctgry/author_books/official_released_books/encoded_truth_book_coverthrough.webp",
      bk_dscrptn:
        "The purpose of the Through The Scripture, The Scripture is Key is to explain how and why the scriptures where introduced and what was the main objective was to bring in the scriptures. nspiration is the building block of all great things, it is the backbone of creativity and production. Even God himself used the word, the spirit, and himself as inspiration to make man. It is the same inspiration that is in the scriptures.",
    },
  ];
  const up_cmng_bks = [];
  const bk_drfts_ids = [];
  const affltd_bks = [];
  try {
    return res.status(200).json({
      offcl_rlssd_bks,
      up_cmng_bks,
      bk_drfts_ids,
      affltd_bks,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//APP url cookie checker
export const ckieUrl = async (req, res) => {
  const { c, r } = req.body;
  try {
    console.log(c, r);
    if (!c) {
      return res.status(200).json({
        dir_url: "/app/lgnpg",
      });
    }
    return res.status(200).json({
      dir_url: `/app/${r}`,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//APP url cookie checker
export const ytchnnldataUrl = async (req, res) => {
  try {
    const yt_data = ytchnnlata_savetojsonlfilefuc();
    if (!yt_data || yt_data.length === 0) {
      return res.status(404).json({
        erMgs: "Unable to retrive content",
      });
    }
    return res.status(200).json(yt_data);
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//show room dowlaod - Digital Artboard 2022_2023 Issue #1 pdf
export const shwrmdwnlddaiss1pdfUrl = async (req, res) => {
  const img_nm = req.params.id;
  try {
    const filePath = path.join(
      __dirname,
      "../public/assets/files/pdfs/Digital Artboard 2022_2023 Issue_1.pdf",
    );
    console.log(filePath);
    //retur nothing but handle err in tyrcatch err on client
    if (!fs.existsSync(filePath)) {
      console.error(`img_not_found: ${img_nm}`);
      return res.status(204).end();
    }
    //stroightdownload
    return res.download(filePath, (err) => {
      if (err) {
        console.log(`Process interrupted or aborted img for: ${img_nm}`, err);
      }
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//APP url cookie checker
export const dgtlartalldataUrl = async (req, res) => {
  try {
    const result = await img_indiModel.findAll({
      where: {
        site_sub_sec: "show_room",
      },
    });

    if (!result || result.length === 0) {
      return res.status(404).json({
        erMgs: "Unable to retrive content",
      });
    }
    const fil_fltrd = result.map((e) => ({
      img_ttl: e.img_filepath.match(/[^/]+$/)[0],
      site_sub_sec_group_tag: e.site_sub_sec_group_tag,
      comments: e.comments,
      likes: e.likes,
      share: e.share,
    }));
    /* console.log("fil_fltrd: ", fil_fltrd); */
    //total in collection
    const total_in_collection = fil_fltrd.length;
    //seven spirit beasts
    const all_black_white_data = [
      ...new Set(
        fil_fltrd.filter(
          (obj) => obj.site_sub_sec_group_tag === "all_black_white",
        ),
      ),
    ];
    //all_color
    const all_color_data = [
      ...new Set(
        fil_fltrd.filter((obj) => obj.site_sub_sec_group_tag === "all_color"),
      ),
    ];
    //twelve_patriarchs
    const twelve_patriarchs_data = [
      ...new Set(
        fil_fltrd.filter(
          (obj) => obj.site_sub_sec_group_tag === "twelve_patriarchs",
        ),
      ),
    ];
    //leading_ladies
    const leading_ladies_data = [
      ...new Set(
        fil_fltrd.filter(
          (obj) => obj.site_sub_sec_group_tag === "leading_ladies",
        ),
      ),
    ];
    //seven spirit beasts
    const seven_spirit_beasts_data = [
      ...new Set(
        fil_fltrd.filter(
          (obj) => obj.site_sub_sec_group_tag === "seven_spirit_beasts",
        ),
      ),
    ]; //leading_ladies
    const outfits_gadgets_data = [
      ...new Set(
        fil_fltrd.filter(
          (obj) => obj.site_sub_sec_group_tag === "outfits_gadgets",
        ),
      ),
    ];
    /*  console.log(seven_spirit_beasts_data); */
    return res.status(200).json({
      seven_spirit_beasts_data: seven_spirit_beasts_data,
      all_black_white_data: all_black_white_data,
      all_color_data: all_color_data,
      twelve_patriarchs_data: twelve_patriarchs_data,
      leading_ladies_data: leading_ladies_data,
      outfits_gadgets_data: outfits_gadgets_data,
      total_in_collection: total_in_collection,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    `;
    return res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//show room dowlaod - Digital Artboard 2022_2023 Issue #1 pdf
export const orderapiUrl = async (req, res) => {
  try {
    const tmp = `
    <div id="authrbookspg_bookcrd_beeterui_sctn">
    <br /><br /><br /><br />
    <div id="frgotpwdpgcntnts_tplogo">
      <img src="assets/logos/fmjr_stores official.png" width="50" alt="">
    </div>
    <p id="authrbookspg_bookcrd_beeterui_unvblbk_ttl">Unavailable Book Format</p>
    <p id="authrbookspg_bookcrd_beeterui_unvblbk_dcscrptn">Selected hardcopy book format is unavilable. Make a preorder of the book instead.</p>
    <br />
    <br />
    <div id="authrbookspg_bookcrd_beeterui_rtrnhomrbtn_pnl"><button id="authrbookspg_bookcrd_beeterui_rtrnhomrbtn">Pre-Order Book</button></div>
    <br /><br /><br />
    `;

    return res.status(200).json({
      mgs: tmp,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    </div>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//issue box
export const rprtissueapiUrl = async (req, res) => {
  const { eml, issue_dscrptn } = req.body;
  try {
    if (eml === "" || issue_dscrptn === "") {
      return res.status(200).json({
        erMgs: "Fill in all fields!",
      });
    }
    //Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(eml)) {
      return res.json({
        erMgs: "Please enter a valid email address.",
      });
    }

    const [new_usr, task] = await issue_report_model.findOrCreate({
      where: {
        eml: eml,
      },
      defaults: {
        eml: eml,
        reported_issue_count: 1,
      },
    });

    //check report count
    if (!task) {
      if (new_usr.dataValues.reported_issue_count >= 3) {
        return res.json({
          erMgs:
            "You have 3 reports pending. Wait for them to be resolved before submitting another one.",
        });
      }

      await new_usr.update({
        reported_issue_count: new_usr.dataValues.reported_issue_count + 1,
      });
    }

    //send email & save report locally to json file
    const { task_done } = await issue_report_fuc(
      new_usr.dataValues.id,
      eml,
      issue_dscrptn,
    );
    if (!task_done) {
      return res.json({
        erMgs: "Unable to complete your report submission. Try again later.",
      });
    }

    const tmp = `
    <br /><br />
    <div class="whyfmjrstrspgcrd_bttm_lftcntnts_thumbimg"><img src="assets/logos/fmjr_stores_pw.png" width="35"></div>
    <br />
    <p class="sggtn_rprt_issue_bulletingtxt_ttl">Issue Submission</p>
    <p class="sggtn_rprt_issue_bulletingtxt">Issue has been reported, response will be sent through provided email or in-store messages.</p>
    <br /><br />
    `;
    return res.status(200).json({
      reported: true,
      reported_mgs: tmp,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    </div>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
//review / suggtions box
export const rvwsggtnsboxapiUrl = async (req, res) => {
  const { eml, issue_dscrptn } = req.body;
  try {
    if (eml === "" || issue_dscrptn === "") {
      return res.status(200).json({
        erMgs: "Fill in all fields!",
      });
    }
    //Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(eml)) {
      return res.json({
        erMgs: "Please enter a valid email address.",
      });
    }
    const [new_usr, task] = await sggtn_box_model.findOrCreate({
      where: {
        eml: eml,
      },
      defaults: {
        eml: eml,
        reported_issue_count: 1,
      },
    });

    //check report count
    if (!task) {
      if (new_usr.dataValues.reported_issue_count >= 3) {
        return res.json({
          erMgs:
            "You have 3 suggestions pending. Wait for them to be resolved before submitting another one.",
        });
      }

      await new_usr.update({
        reported_issue_count: new_usr.dataValues.reported_issue_count + 1,
      });
    }

    //send email & save suggestion locally to json file
    const { task_done } = await sggtn_box_fuc(
      new_usr.dataValues.id,
      eml,
      issue_dscrptn,
    );
    if (!task_done) {
      return res.json({
        erMgs:
          "Unable to complete your suggestion submission. Try again later.",
      });
    }

    const tmp = `
    <br /><br />
    <div class="whyfmjrstrspgcrd_bttm_lftcntnts_thumbimg"><img src="assets/logos/fmjr_stores_pw.png" width="35"></div>
    <br />
    <p class="sggtn_rprt_issue_bulletingtxt_ttl">Suggestion Submission</p>
    <p class="sggtn_rprt_issue_bulletingtxt">Suggestion has been submitted, response will be sent through provided email or in-store messages.</p>
    <br /><br />
    `;
    return res.status(200).json({
      reported: true,
      reported_mgs: tmp,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    </div>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//
export const grphcdsgncrshcursrgstrtnapiUrl = async (req, res) => {
  const { eml, cntnt } = req.body;
  try {
    if (eml === "" || cntnt === "") {
      return res.status(200).json({
        erMgs: "Fill in all fields!",
      });
    }
    //Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(eml)) {
      return res.json({
        erMgs: "Please enter a valid email address.",
      });
    }
    //contact validation
    const trimmed = cntnt.trim();
    const valid_chars = /^\+?[0-9\s\-\(\)]+$/;
    if (!valid_chars.test(trimmed)) {
      return res.status(400).json({
        erMgs: "Phone number contains invalid characters",
      });
    }
    const digits_only = trimmed.replace(/\D/g, "");
    if (digits_only.length < 7 || digits_only.length > 15) {
      return res.json({
        erMgs: "Phone number must contain between 7 and 15 digits.",
      });
    }

    const [new_usr, task] = await lessions_model.findOrCreate({
      where: {
        eml: eml,
      },
      defaults: {
        eml: eml,
        graphics_design_crash_course: true,
        phn: cntnt,
      },
    });
    if (!task) {
      return res.json({
        erMgs: "Provided email account is already registered.",
      });
    }

    //send email & save suggestion locally to json file
    const { task_done } = await lessons_nodemailer_fuc(eml);
    if (!task_done) {
      return res.json({
        erMgs: "Unable to complete your registration. Try again later.",
      });
    }

    const tmp = `
    <div id="cors_clss_wrkspcpg_prrgstr_stcn_tmpmgs">
    <br /><br />
    <div class="whyfmjrstrspgcrd_bttm_lftcntnts_thumbimg"><img src="assets/logos/fmjr_stores_pw.png" width="35"></div>
    <br />
    <p class="sggtn_rprt_issue_bulletingtxt_ttl">Registration Completed</p>
    <p class="sggtn_rprt_issue_bulletingtxt">You have successfully registered for a graphics design crash course.</p>
    <p class="sggtn_rprt_issue_bulletingtxt">check your email or in-store messages for any updates.</p>
    <br /><br />
    </div>
    `;
    return res.status(200).json({
      reported: true,
      reported_mgs: tmp,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    </div>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};

//Design_2026
export const designimgsapiUrl = async (req, res) => {
  const { num } = req.body;
  try {
    let file_path;

    if (num === 1) {
      file_path = path.join(
        __dirname,
        `../public/dist/imgs/ctgry/portfolio/who_am_i/low_imgs`,
      );
    } else {
      file_path = path.join(
        __dirname,
        `../public/dist/imgs/ctgry/portfolio/Design_2026/low_imgs`,
      );
    }
    const files = await fs.promises.readdir(file_path);
    return res.status(200).json({
      fl_dir: true,
      fl_cunt: files,
    });
  } catch (error) {
    console.log(error);
    const erMgs_div = `
    <p>err_code: 001</p>
    <p>Unable to process request!</p>
    <p>Contact customer support, if issue persists</p>
    </div>
    `;
    res.status(400).json({
      erMgs: erMgs_div,
    });
  }
};
