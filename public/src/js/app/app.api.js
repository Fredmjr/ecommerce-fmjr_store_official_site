//Reusabled fetch request
const app_api_request = async (
  url,
  method,
  body = null,
  customHeaders = {},
) => {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...customHeaders,
    },
  };

  if (body) options.body = JSON.stringify(body);

  try {
    const response = await fetch(url, options);
    const contentType = response.headers.get("content-type");

    if (contentType && contentType.includes("application/json")) {
      return await response.json();
    } else {
      return await response.text();
    }
  } catch (err) {
    console.error(`Error with ${method} request:`, err);
  }
};
//default spinner
const app_api_spinner_fuc = (e) => {
  const spinner = `<div id="spnrpnl"><span><img class="ldngicn" width="30" src="dist/icons/loading.svg" alt=""></span></div>`;
  e.innerHTML = "";
  app_btns_getelem("main").innerHTML = spinner;
};

//reusable promise cached checker & if not cached download then cache & render/display img
//ALLOWWED eg exmaple
//DISALLOWED eg example.webp
//DISALLOWED eg /public/dist/imgs/example.webp
const app_api_img_cache_checker_or_dwnld_cache_fuc = async (
  obj,
  arr,
  arg_endpoint,
  prnt_e,
  chld_e_classnm,
) => {
  prnt_e.innerHTML = "";
  const tasks_array_fuc = obj.map(async (ind_task) => {
    const img = ind_task + ".webp";
    const img_plain_nm = ind_task;
    /*  console.log(img); */
    const cachedResponse = await caches.match(`${arg_endpoint}/${img}`);

    if (cachedResponse) {
      const offline_img_blob = URL.createObjectURL(await cachedResponse.blob());
      /*  console.log("cached", offline_img_blob); */
      //render here v1.0.0.0
      const img_sclspnl = `
                <div class="grphcsflpgcntnts_ttm_main_crd_thumbnail_sclspnl">
                <img class="grphcsflpgcntnts_ttm_main_crd_thumbnail_sclspnl_icncl" src="dist/icons/semi menu.svg" width="10">FUllview
               `;
      const img_popuppnl = `
                <div class="grphcsflpgcntnts_ttm_main_crd_thumbnail_img_popuppnl">
                <img class="grphcsflpgcntnts_ttm_main_crd_thumbnail_img_popuppnll_icncl" src="dist/icons/like_2.svg" width="10">
               `;
      const chld_e_img = document.createElement("img");
      chld_e_img.style.width = "100%";
      chld_e_img.src = offline_img_blob;
      const chld_e = document.createElement("div");
      chld_e.className = chld_e_classnm;
      chld_e.innerHTML = img_popuppnl;
      chld_e.appendChild(chld_e_img);
      prnt_e.appendChild(chld_e);
    } else {
      try {
        set = await app_btn_cache_set_Img(
          `${arg_endpoint}/${img}`,
          img_plain_nm,
        );
        /*  console.log("dwnld thencached img", img); */
        //reuse later
        arr.push(img);
      } catch (err) {
        console.log(err);
      }
    }
  });

  await Promise.all(tasks_array_fuc);
  const tasks_done = true;
  return { tasks_done, arr, arg_endpoint, prnt_e, chld_e_classnm };
};

//reusable button function
const app_api_getelem = (e) => {
  return document.getElementById(e) || document.querySelector(`.${e}`);
};

//mont and date api
let calendar_obj_data;
let fmjr_clndr_evnt;
let calendar_btn_clicked = false;
let calendar_event_btn_clicked = false;

home.addEventListener("click", async (e) => {
  if (
    e.target.closest("#ctgryctgries_clndrBtn") ||
    e.target.closest("#ctgry_menuBtn_drpdwnmenulnkclndrBtn") ||
    e.target.closest("#quklnksscls_crdlnks_eventsbtn")
  ) {
    const data = await app_api_request("/api/dtmtndataapi", "GET");
    if (data) {
      /*  app_api_getelem("clndrcrd_bttm_lftcndrpnl_dayscntnr").innerHTML =
        "loading"; */
      //localstorage - mont & days
      const parsed_data = typeof data === "string" ? JSON.parse(data) : data;
      parsed_data.month_date_data.forEach((e) => {
        if (e.month_tag) {
          localStorage.setItem(e.month_tag, JSON.stringify(e));
        }
      });

      //calendar year range data - variable
      calendar_obj_data = data.month_date_data;

      //localstorage - fmjr events
      localStorage.setItem(
        "fmjr_clndr_evnt_data",
        JSON.stringify(parsed_data.fmjr_clndr_evnt_data),
      );
      //event calendar year range data - variable
      fmjr_clndr_evnt = data.fmjr_clndr_evnt_data;
    }
    calendar_btn_clicked = true;
    calendar_event_btn_clicked = false;
  }
});

//events_schedules
home.addEventListener("click", async (e) => {
  if (
    e.target.closest("#ctgryctgries_evntsschdlsBtn") ||
    e.target.closest("#ctgry_menuBtn_drpdwnmenulnkevntsschdlsBtn")
  ) {
    const data = await app_api_request("/api/dtmtndataapi", "GET");
    if (data) {
      /*   console.log(
        "clicked and showing data.usr_clndr_evnt_data: ",
        data.usr_clndr_evnt_data,
      ); */
      /*  app_api_getelem("clndrcrd_bttm_lftcndrpnl_dayscntnr").innerHTML =
        "loading"; */
      //localstorage - mont & days
      const parsed_data = typeof data === "string" ? JSON.parse(data) : data;
      parsed_data.month_date_data.forEach((e) => {
        if (e.month_tag) {
          localStorage.setItem(e.month_tag, JSON.stringify(e));
        }
      });

      //calendar year range data - variable
      calendar_obj_data = data.month_date_data;

      //localstorage - fmjr events
      localStorage.setItem(
        "usr_clndr_evnt_data",
        JSON.stringify(parsed_data.usr_clndr_evnt_data),
      );
      //event calendar year range data - variable
      fmjr_clndr_evnt = data.usr_clndr_evnt_data;
    }
    calendar_event_btn_clicked = true;
    calendar_btn_clicked = false;
  }
});

const apibsrvr = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    mutation.addedNodes.forEach((node) => {
      const el1 = node.matches?.(".clndrcrd_bttm_lftft")
        ? node
        : node.querySelector?.(".clndrcrd_bttm_lftft");
      const el2 = node.matches?.("#clndrcrd_bttm_lftmonthtopttl")
        ? node
        : node.querySelector?.("#clndrcrd_bttm_lftmonthtopttl");
      const el3 = node.matches?.("#clndrcrd_bttm_lftmonth_genericbtnsbkwd")
        ? node
        : node.querySelector?.("#clndrcrd_bttm_lftmonth_genericbtnsbkwd");
      const el4 = node.matches?.("#clndrcrd_bttm_lftmonth_genericbtnsfrwd")
        ? node
        : node.querySelector?.("#clndrcrd_bttm_lftmonth_genericbtnsfrwd");
      const el5 = node.matches?.("#accntspgcntnts_subbnnrclndrsec_crtbtn")
        ? node
        : node.querySelector?.("#accntspgcntnts_subbnnrclndrsec_crtbtn");
      const el6 = node.matches?.("#whyfmjrstrpg")
        ? node
        : node.querySelector?.("#whyfmjrstrpg");
      const el7 = node.matches?.("#grphcsflpg")
        ? node
        : node.querySelector?.("#grphcsflpg");
      const el8 = node.matches?.(
        "#grphcsflpgcntnts_bttm_ctgry_crd_dscrptn_id_0",
      )
        ? node
        : node.querySelector?.("#grphcsflpgcntnts_bttm_ctgry_crd_dscrptn_id_0");

      //calendar year range data - data render
      if (el1) {
        el1.textContent = `Calendar Range: ${calendar_obj_data[0].month} - ${calendar_obj_data[calendar_obj_data.length - 1].month}`;
      }
      if (el2) {
        //calendar year range data - data render
        el2.textContent = `${calendar_obj_data[0].month}`;
        /*  console.log(calendar_obj_data[0]); */

        const now = new Date();
        const options = { month: "long", year: "numeric" };
        const current_month_year = now.toLocaleDateString("en-US", options);
        const index = calendar_obj_data.findIndex(
          (obj) => obj.month === current_month_year,
        );

        /*   console.log("index", index); */
        let new_index = index;
        const cntr_num = app_api_getelem("clndrcrd_bttm_lftcndrpnl_dayscntnr");
        let forwrdbtn_clicked = false;

        //resuable month calendar contents
        const resuable_clndr_month_cntnts_func = () => {
          cntr_num.innerHTML = "";
          el2.textContent = calendar_obj_data[new_index].month;

          //generic gap fller
          for (let i = 1; i <= calendar_obj_data[new_index].num_day - 1; i++) {
            const filler = document.createElement("p");
            filler.style.height = "16.5%";
            filler.style.width = "14%";
            filler.className =
              "clndrcrd_bttm_lftcndrpnl_new_datecntnr_txtclfllrs ";
            cntr_num.appendChild(filler);
          }
          //days contents
          for (let i = 1; i <= calendar_obj_data[new_index].days; i++) {
            const cndr_pank_tem = document.createElement("p");
            cndr_pank_tem.textContent = i;
            cndr_pank_tem.style.height = "16.5%";
            cndr_pank_tem.style.width = "14%";
            cndr_pank_tem.className =
              "clndrcrd_bttm_lftcndrpnl_new_datecntnr_txtcl";
            cndr_pank_tem.dataset.evnttag = `${calendar_obj_data[new_index].month_tag}_${i}`;
            cndr_pank_tem.id = `${calendar_obj_data[new_index].month_tag}_${i}`;
            cntr_num.appendChild(cndr_pank_tem);
          }

          //event day
          /* const monthKey = "june_26";  */
          const monthKey = calendar_obj_data[new_index].month_tag;
          const month_events = fmjr_clndr_evnt[monthKey];
          const event_mnth_cntnr = app_api_getelem(
            "clndrcrd_bttm_rghtcrdcntnr",
          );
          //fmjr store events & event day styles
          const event_mnth_cntnr_fuc = () => {
            //day card - render notes
            if (month_events) {
              event_mnth_cntnr.innerHTML = "";
              for (const event_key in month_events) {
                const temp = document.createElement("div");
                temp.innerHTML = `
            <div class="clndrcrd_bttm_rghtcrddttmrdio">
              <div class="clndrcrd_bttm_rghtcrddttmrdioinner">
                <img class="ctgryctgries_icnscl" src="dist/icons/calendar.svg" width="10"></div></div>
            <div class="clndrcrd_bttm_rghtcrddttm">
              <p class="clndrcrd_bttm_rghtcrddttmtxt">${month_events[event_key].date}</p>
            </div>
            <p class="clndrcrd_bttm_rghtcrdttl">${month_events[event_key].ttl}</p>
            <p class="clndrcrd_bttm_rghtcrddscrptn">${month_events[event_key].dscrptn}</p>`;
                temp.className = "clndrcrd_bttm_rghtcrd";
                event_mnth_cntnr.appendChild(temp);
                //day card - styles
                const elem_for_styles = app_api_getelem(
                  month_events[event_key].data_evnttag,
                );
                if (elem_for_styles) {
                  elem_for_styles.style.backgroundColor = "#b3324f";
                  elem_for_styles.style.color = "white";
                }
              }
            } else {
              event_mnth_cntnr.innerHTML = "";
              const a = `<div id="generic_empty_event_clndnr">
            <div id+"generic_empty_event_clndnr_img">
            <div  id="generic_empty_event_clndnr_img"><img src="dist/imgs/calendar_events_unavailable.webp" width="45"></div>
            <p style="text-align:center;">No Upcoming Events</p>
             </div>
            </div>`;
              event_mnth_cntnr.innerHTML = a;
            }
          };
          if (calendar_btn_clicked === true) {
            event_mnth_cntnr_fuc();
          }

          //custmer or user events & event day styles
          const event_mnth_cntnr_fuc2 = () => {
            //day card - render notes
            if (month_events) {
              event_mnth_cntnr.innerHTML = "";
              for (const event_key in month_events) {
                const temp = document.createElement("div");
                temp.innerHTML = `
            <div class="clndrcrd_bttm_rghtcrddttmrdio">
              <div class="clndrcrd_bttm_rghtcrddttmrdioinner2">
                <img class="ctgryctgries_icnscl" src="dist/icons/calendar.svg" width="10"></div></div>
            <div class="clndrcrd_bttm_rghtcrddttm">
              <p class="clndrcrd_bttm_rghtcrddttmtxt">${month_events[event_key].date}</p>
            </div>
            <p class="clndrcrd_bttm_rghtcrdttl">${month_events[event_key].ttl}</p>
            <p class="clndrcrd_bttm_rghtcrddscrptn">${month_events[event_key].dscrptn}</p>`;
                temp.className = "clndrcrd_bttm_rghtcrd";
                event_mnth_cntnr.appendChild(temp);
                //day card - styles
                const elem_for_styles = app_api_getelem(
                  month_events[event_key].data_evnttag,
                );
                if (elem_for_styles) {
                  elem_for_styles.style.backgroundColor = "#380a86";
                  elem_for_styles.style.color = "white";
                }
              }
            } else {
              event_mnth_cntnr.innerHTML = "";
              const a = `<div id="generic_empty_event_clndnr">
            <div id+"generic_empty_event_clndnr_img">
            <div  id="generic_empty_event_clndnr_img"><img src="dist/imgs/calendar_events_unavailable.webp" width="45"></div>
            <p style="text-align:center;">No Upcoming Events</p>
             </div>
            </div>`;
              event_mnth_cntnr.innerHTML = a;
            }
          };
          if (calendar_event_btn_clicked === true) {
            event_mnth_cntnr_fuc2();
          }
        };

        //auto current selected month
        resuable_clndr_month_cntnts_func();
        new_index++;

        //month selection - backward
        el3.addEventListener("click", () => {
          const len = calendar_obj_data.length;
          let target_index;
          if (forwrdbtn_clicked) {
            target_index = (new_index - 2 + len) % len;
            forwrdbtn_clicked = false;
          } else {
            target_index = (new_index - 2 + len) % len;
          }

          new_index = target_index;
          resuable_clndr_month_cntnts_func();
          new_index = (target_index + 1) % len;
        });
        //month selection - forward
        el4.addEventListener("click", () => {
          forwrdbtn_clicked = true;
          if (new_index < calendar_obj_data.length) {
            resuable_clndr_month_cntnts_func();
            new_index++;
          } else {
            new_index = index;
          }
        });
      }

      //calendar
      if (el5) {
        const el_yr = app_api_getelem(
          "accntspgcntnts_subbnnrclndrseccl_date_yrid",
        );
        const el_mnth = app_api_getelem(
          "accntspgcntnts_subbnnrclndrseccl_date_mnthid",
        );
        const el_day = app_api_getelem(
          "accntspgcntnts_subbnnrclndrseccl_date_dayid",
        );

        const el_ttl = app_api_getelem(
          "accntspgcntnts_subbnnrclndrsec_details_eventttl",
        );
        const el_dscrptn = app_api_getelem(
          "accntspgcntnts_subbnnrclndrsec_dscrptnbox",
        );

        //resuable day of month
        const get_next_day_fuc = (day, month_name, year, is_forward) => {
          day = Number(day);
          const month_days = {
            January: 31,
            March: 31,
            May: 31,
            July: 31,
            August: 31,
            October: 31,
            December: 31,
            April: 30,
            June: 30,
            September: 30,
            November: 30,
            February: 28,
          };

          if (month_name === "February") {
            const is_leap_year =
              (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
            month_days["February"] = is_leap_year ? 29 : 28;
          }

          const max_days = month_days[month_name];

          if (is_forward) {
            if (day >= max_days) {
              return day;
            }
            return day + 1;
          } else {
            if (day <= 1) {
              return day;
            }
            return day - 1;
          }
        };
        //resuable month of year
        const get_next_nonth_fuc = (month_nm, is_mnth_forward) => {
          const m = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
          ];

          const index = m.indexOf(month_nm);
          if (index === -1) return month_nm;

          if (is_mnth_forward) {
            return m[(index + 1) % 12];
          } else {
            return m[(index - 1 + 12) % 12];
          }
        };
        //resuable year
        const get_next_yr_fuc = (yr, is_yr_forward) => {
          const numeric_yr = Number(yr);
          if (is_yr_forward) {
            return numeric_yr + 1;
          } else if (yr === "2026") {
            return numeric_yr;
          } else {
            return numeric_yr - 1;
          }
        };

        //add day
        app_api_getelem(
          "accntspgcntnts_subbnnrclndrseccl_dateadddaybtn",
        ).addEventListener("click", () => {
          let is_forward = true;
          const selcted_day = get_next_day_fuc(
            el_day.innerText,
            el_mnth.innerText,
            el_yr.innerText,
            is_forward,
          );
          el_day.innerText = selcted_day;
        });
        //sub day
        app_api_getelem(
          "accntspgcntnts_subbnnrclndrseccl_datesubdaybtn",
        ).addEventListener("click", () => {
          let is_forward = false;
          const selcted_day = get_next_day_fuc(
            el_day.innerText,
            el_mnth.innerText,
            el_yr.innerText,
            is_forward,
          );
          el_day.innerText = selcted_day;
        });

        //next month
        app_api_getelem(
          "accntspgcntnts_subbnnrclndrseccl_datenxtmnthbtn",
        ).addEventListener("click", () => {
          let is_forward = true;
          const m = get_next_nonth_fuc(el_mnth.innerText, is_forward);
          el_mnth.innerText = m;
        });
        //previous month
        app_api_getelem(
          "accntspgcntnts_subbnnrclndrseccl_dateprvusmnthbtn",
        ).addEventListener("click", () => {
          let is_forward = false;
          const m = get_next_nonth_fuc(el_mnth.innerText, is_forward);
          el_mnth.innerText = m;
        });
        //next year
        app_api_getelem(
          "accntspgcntnts_subbnnrclndrseccl_datenextyrbtn",
        ).addEventListener("click", () => {
          let is_yr_forward = true;
          const y = get_next_yr_fuc(el_yr.innerText, is_yr_forward);
          el_yr.innerText = y;
        });
        //previous
        app_api_getelem(
          "accntspgcntnts_subbnnrclndrseccl_datenprvusyrbtn",
        ).addEventListener("click", () => {
          let is_yr_forward = false;
          const y = get_next_yr_fuc(el_yr.innerText, is_yr_forward);
          el_yr.innerText = y;
        });
        //final create event
        el5.addEventListener("click", () => {
          /*   console.log(
            "EVENT DETAILS - DATE: ",
            el_day.innerText,
            el_mnth.innerText,
            el_yr.innerText,
          );
          console.log("EVENT DETAILS - TITLE: ", el_ttl.value);
          console.log("EVENT DETAILS - DESCRPTION: ", el_dscrptn.value); */
        });
      }

      //why fmjr stores
      if (el6) {
        (async () => {
          /*   spinner_fuc(); */
          const data = await app_btns_request("/api/cnrsatnsapi", "GET");
          if (data) {
            /*  app_btns_getelem("main").innerHTML = data */
            /* console.log(data); */
            data.conversation.forEach((e) => {
              const temp_el = document.createElement("p");
              const p_el = app_api_getelem("whyfmjrstrspgcrd_bttm_rght");
              temp_el.innerHTML = `
               <div class="clndrcrd_bttm_rghtcrd">
                <div class="clndrcrd_bttm_rghtcrddttmrdio">
                  <div class="clndrcrd_bttm_rghtcrddttmrdioinner2">
                    <img
                      class="ctgryctgries_icnscl"
                      src="dist/icons/faqs.svg"
                      width="10"
                    /></div></div>
                <div class="clndrcrd_bttm_rghtcrddttm">
                </div>
                <p class="whyfmjrstrspgcrd_bttm_rghtspkr1">
                  ${e.speaker_1}
                </p>
                <p class="whyfmjrstrspgcrd_bttm_rghtspkr2">${e.speaker_2}</p>
              </div>
              `;
              p_el.appendChild(temp_el);
            });
          }
        })();
      }
      //all graphics desgn section api
      if (el7) {
        const grphc_dsgn_auto_data_api = async () => {
          const data = await app_api_request("/api/grphcsdsgndataapi", "GET");
          if (data) {
            const el_prnt = app_api_getelem("grphcsflpgcntnts_bttm_ctgry");
            el_prnt.innerHTML = "";
            for (let i = 0; i < data.grphc_dsgn_type.length; i++) {
              /*  console.log(data.grphc_dsgn_type[i]); */
              const el_chld = document.createElement("button");
              el_chld.className = "grphcsflpgcntnts_bttm_ctgry_crd";
              el_chld.id = data.grphc_dsgn_type[i].id;
              el_chld.innerHTML = `
                  <div class="grphcsflpgcntnts_bttm_ctgry_crd_img"><img class="grphcsflpgcntnts_bttm_ctgry_crd_img_icncl" src="dist/icons/${data.grphc_dsgn_type[i].icon}.svg" width="15"></div>
                  <div class="grphcsflpgcntnts_bttm_ctgry_crd_info">
                    <p class="grphcsflpgcntnts_bttm_ctgry_crd_ttl">${data.grphc_dsgn_type[i].title}</p>
                    <p class="grphcsflpgcntnts_bttm_ctgry_crd_dscrptn" id="grphcsflpgcntnts_bttm_ctgry_crd_dscrptn_id_${i}">0 in Collection</p>
                  </div>
                `;

              el_prnt.appendChild(el_chld);
            }
          }
        };
        grphc_dsgn_auto_data_api();
      }

      //total all flyers counts - solution 1 (one big data with substrate after render)
      /* if (el8) {
        (async (e) => {
          const data_obj = await app_btns_request(
            "/api/grphcsdsgndatasctnapi",
            "GET",
          );
          //all posters & flyers total number
          el8.innerHTML = `${data_obj.all_flyers_count} in Collection`;
          //recent posters & flyers
          //reusable promise cached checker
          //arguements: array data, empty newly added array, endpoint url (individual imgs), parent variable & child classname
          //return: task done signal,  empty newly added (arr), endpoint url (individual imgs), parent variable & child classname
          const argument_arr_obj = data_obj.recnt_flyers;
          const renewly_cached = [];
          const endpoint = "/api/rcntpstrflyrsindiimgapi";
          const prnt_e_var = app_api_getelem("grphcsflpgcntnts_bttm_main");
          const chld_e_var_classnm = "grphcsflpgcntnts_ttm_main_crd_thumbnail";
          app_api_img_cache_checker_or_dwnld_cache_fuc(
            argument_arr_obj,
            renewly_cached,
            endpoint,
            prnt_e_var,
            chld_e_var_classnm,
          ).then((e) => {
            console.log(
              "done",
              e.tasks_done,
              e.arr,
              e.arg_endpoint,
              e.prnt_e,
              e.chld_e_classnm,
            );
            if (e.arr.length > 0) {
              (async () => {
                for (let i = 0; i < e.arr.length; i++) {
                  const new_cachedResponse = await caches.match(
                    `${e.arg_endpoint}/${e.arr[i]}`,
                  );

                  if (new_cachedResponse) {
                    const new_offline_img_blob = URL.createObjectURL(
                      await new_cachedResponse.blob(),
                    );
                    console.log("new cached", new_offline_img_blob);
                    //render here v2.0.0.0
                    const img_sclspnl = `
                      <div class="grphcsflpgcntnts_ttm_main_crd_thumbnail_sclspnl">
                      <img class="grphcsflpgcntnts_ttm_main_crd_thumbnail_sclspnl_icncl" src="dist/icons/semi menu.svg" width="10">
                    `;

                    const chld_e_img = document.createElement("img");
                    chld_e_img.style.width = "100%";
                    chld_e_img.src = new_offline_img_blob;
                    const chld_e = document.createElement("div");
                    chld_e.className = e.chld_e_classnm;
                    chld_e.innerHTML = img_sclspnl;
                    chld_e.appendChild(chld_e_img);
                    e.prnt_e.appendChild(chld_e);
                  }
                }
              })();
            }
          });
        })();
      } */
      const app_api_reusable_pstrs_flyrs_render_fuc = async (
        a_data,
        a_endpoint,
      ) => {
        //shufle into pages
        const result = [];
        const pages_arr_fuc = (arg_data, arr_size = 30) => {
          for (let i = 0; i < arg_data.length; i += arr_size) {
            const chunk = arg_data.slice(i, i + arr_size);
            result.push(chunk);
          }
          return result;
        };
        //redner pages btns
        const pages_arr = pages_arr_fuc(a_data);
        global_pages_arr_data = pages_arr;
        /*   console.log(pages_arr.length); */
        /* app_btns_spinner_fuc(app_btns_getelem("grphcsflpgcntnts_bttm_main")); */
        const btns_pnl = app_btns_getelem("grphcsflpgcntnts_ttm_lwstbttm");
        btns_pnl.innerHTML = "";

        btns_pnl.style.justifyContent = "center";
        btns_pnl.style.gap = "5px";
        btns_pnl.style.alignItems = "center";
        for (let i = 0; i < pages_arr.length; i++) {
          const el_chld = document.createElement("div");
          el_chld.className = "grphcs_pgsbtns_cl";
          el_chld.dataset.pg_index = i;
          el_chld.innerHTML = `${i + 1}`;
          btns_pnl.appendChild(el_chld);
        }
        /*   btns_pnl.style.display = "flex"; */

        //render flyers for page 1 (current - index 0)
        const obj_data = global_pages_arr_data[0];
        const endpoint = a_endpoint;
        const prnt_e = app_api_getelem("grphcsflpgcntnts_bttm_main");
        const chld_e_classnm = "grphcsflpgcntnts_ttm_main_crd_thumbnail";

        /* prnt_e.innerHTML = ""; */
        let emptied_api_prnt_e = false;

        //1.render, 2.dowload & cache, 3.render downloaded & cached flyers
        //steps 1 & 2
        const rndr_flyrs_fuc = async (
          arg_cached_esponse,
          arg_emptied_api_prnt_e,
        ) => {
          const offline_img_blob = URL.createObjectURL(
            await arg_cached_esponse.blob(),
          );
          const img_popuppnl = `
       <div class="grphcsflpgcntnts_ttm_main_crd_thumbnail_img_popuppnl">
       <img class="grphcsflpgcntnts_ttm_main_crd_thumbnail_img_popuppnll_icncl" src="dist/icons/like_2.svg" width="10">
      `;
          const chld_e_img = document.createElement("img");
          chld_e_img.style.width = "100%";
          chld_e_img.src = offline_img_blob;

          const chld_e = document.createElement("div");
          chld_e.className = chld_e_classnm;
          chld_e.innerHTML = img_popuppnl;
          chld_e.style.visibility = "hidden";
          chld_e.appendChild(chld_e_img);

          //empty prnt elem only once when flyrs are actually ready
          if (arg_emptied_api_prnt_e === false) {
            prnt_e.innerHTML = "";
            emptied_api_prnt_e = true;
          }
          prnt_e.appendChild(chld_e);

          //smooth anima img elem insertion
          setTimeout(() => {
            requestAnimationFrame(() => {
              chld_e.style.visibility = "";
              chld_e.animate(
                [
                  { opacity: 0, transform: "scale(0.9)" },
                  { opacity: 1, transform: "scale(1)" },
                ],
                300,
              );
            });
          }, 300);
        };

        const newly_cached_flyrs = [];
        for (let i = 0; i < obj_data.length; i++) {
          const img_url = `${obj_data[i]}.webp`;
          const cachedResponse = await caches.match(`${endpoint}/${img_url}`);

          if (cachedResponse) {
            //empty prnt elem only once when flyrs are actually ready
            /* if (emptied_api_prnt_e === false) {
              prnt_e.innerHTML = "";
              emptied_api_prnt_e = true;
              console.log("cached");
            } */
            await rndr_flyrs_fuc(cachedResponse, emptied_api_prnt_e);
          } else {
            /*  console.log(`${endpoint}/${img_url}`, obj_data[i]); */
            const cache = await caches.open(obj_data[i]);
            await cache.add(`${endpoint}/${img_url}`);
            newly_cached_flyrs.push(obj_data[i]);
            /*     console.log("not match", img_url); */
          }
        }

        //steps 3
        if (newly_cached_flyrs.length > 0) {
          for (let i = 0; i < newly_cached_flyrs.length; i++) {
            /*    if (emptied_api_prnt_e === false) {
              prnt_e.innerHTML = "";
              emptied_api_prnt_e = true;
              console.log("cached");
            } */
            const img_url = `${newly_cached_flyrs[i]}.webp`;
            const cachedResponse = await caches.match(`${endpoint}/${img_url}`);
            await rndr_flyrs_fuc(cachedResponse, emptied_api_prnt_e);
          }
        }
      };
      if (el8) {
        (async () => {
          const data_obj = await app_btns_request(
            "/api/grphcsdsgndatasctnapi",
            "GET",
          );
          //all posters & flyers total number
          el8.innerHTML = `${data_obj.all_flyers_count} in Collection`;
          const p = home.querySelector("#grphc_dsgn_type_pstr_flyrs");
          p.querySelector(
            ".grphcsflpgcntnts_bttm_ctgry_crd_img_icncl",
          ).style.filter =
            "invert(24%) sepia(85%) saturate(2206%) hue-rotate(326deg)";

          //recent flyers
          const prnt_el = app_btns_getelem(
            "authrbookspgcntnts_maincntnts_err_icn_mgs_pnl",
          );
          if (prnt_el) {
            prnt_el.outerHTML = `<div id="grphcsflpgcntnts_bttm_main"></div>`;
            const end_point = "/api/rcntpstrflyrsindiimgapi";
            global_pages_arr_data_url = end_point;
            await app_api_reusable_pstrs_flyrs_render_fuc(
              data_obj.recnt_flyers,
              end_point,
            );
          }
        })();
      }
    });
  });
});

apibsrvr.observe(app_api_getelem("home"), { childList: true, subtree: true });
