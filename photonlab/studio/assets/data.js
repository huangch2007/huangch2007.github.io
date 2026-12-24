window.STUDIO_DATA = {
 "kind": "illustrative synthetic scene, not a benchmark",
 "size": [
  1600,
  1000
 ],
 "p": 6,
 "scenes": {
  "warm": {
   "light": [
    1.478764935525849,
    0.9168342600260263,
    0.41405418194723775
   ],
   "truth": [
    0.826813433565264,
    0.5126243288104637,
    0.23150776139827398
   ],
   "clipped_fraction": 0.065746875,
   "results": {
    "all_pixels": {
     "valid_fraction": 1.0,
     "known_light_card_cast_deg": 7.084295978906237,
     "methods": {
      "gray_world": {
       "raw": [
        0.2106292692731508,
        0.13880086092751634,
        0.08650587742743224
       ],
       "prediction": [
        0.7898457437871294,
        0.5204939921973271,
        0.3243912839578849
       ],
       "error_deg": 5.747977170535515,
       "card_cast_deg": 2.6973092221632875
      },
      "white_patch": {
       "raw": [
        1.0,
        1.0,
        1.0
       ],
       "prediction": [
        0.5773502691896258,
        0.5773502691896258,
        0.5773502691896258
       ],
       "error_deg": 24.907917929434124,
       "card_cast_deg": 20.999284986874887
      },
      "shades_of_gray": {
       "raw": [
        0.6400274814231734,
        0.5497980101925238,
        0.524280745631759
       ],
       "prediction": [
        0.6442993899321208,
        0.5534676757398862,
        0.5277800943993485
       ],
       "error_deg": 20.178658390421997,
       "card_cast_deg": 17.009674071894338
      }
     }
    },
    "emitters_excluded": {
     "valid_fraction": 0.931290625,
     "known_light_card_cast_deg": 7.084295978906237,
     "methods": {
      "gray_world": {
       "raw": [
        0.16015004784016887,
        0.09879046015963218,
        0.05599455374052178
       ],
       "prediction": [
        0.815744983290527,
        0.5032019868805158,
        0.28521550209593927
       ],
       "error_deg": 3.18835004306203,
       "card_cast_deg": 1.4041103016222023
      },
      "white_patch": {
       "raw": [
        0.9999835225950656,
        0.970655419901762,
        0.6456149081453496
       ],
       "prediction": [
        0.6510776338497533,
        0.6319824475037769,
        0.420352353089337
       ],
       "error_deg": 16.341012457426913,
       "card_cast_deg": 13.804073608123074
      },
      "shades_of_gray": {
       "raw": [
        0.48117670581572214,
        0.28764088652269937,
        0.18027850990699884
       ],
       "prediction": [
        0.8171178262212404,
        0.4884619165620859,
        0.3061428002419273
       ],
       "error_deg": 4.530162486671411,
       "card_cast_deg": 2.5273450732955602
      }
     }
    },
    "neon_off": {
     "valid_fraction": 1.0,
     "known_light_card_cast_deg": 0.01216058264428121,
     "methods": {
      "gray_world": {
       "raw": [
        0.17118040807481696,
        0.09880393194573277,
        0.03305202819676952
       ],
       "prediction": [
        0.8542231594199722,
        0.4930506233687164,
        0.16493597759822173
       ],
       "error_deg": 4.275666302221451,
       "card_cast_deg": 9.510254027433845
      },
      "white_patch": {
       "raw": [
        1.0,
        1.0,
        1.0
       ],
       "prediction": [
        0.5773502691896258,
        0.5773502691896258,
        0.5773502691896258
       ],
       "error_deg": 24.907917929434124,
       "card_cast_deg": 24.91169506936846
      },
      "shades_of_gray": {
       "raw": [
        0.6066606792168443,
        0.4966041410962737,
        0.3582136638880616
       ],
       "prediction": [
        0.7038177941540563,
        0.5761356275889729,
        0.41558182257502385
       ],
       "error_deg": 13.225403092525857,
       "card_cast_deg": 16.118060401624216
      }
     }
    }
   },
   "images": {
    "observed": {
     "file": "assets/warm_observed.jpg",
     "sha256": "152693a86e09f1c529391f9378ff2be960d782f797bab381ad622afebb19de0b"
    },
    "known": {
     "file": "assets/warm_known.jpg",
     "sha256": "841cc77fd946107a2d11da3fcaa525660c9cb6aa378195dc5ae10665514528b0"
    },
    "all_pixels/gray_world": {
     "file": "assets/warm_all_pixels_gray_world.jpg",
     "sha256": "3aea7774e3d6aa149ba6df130e06ba037191657f5ff0e7ea9269c826f5f67164"
    },
    "all_pixels/white_patch": {
     "file": "assets/warm_all_pixels_white_patch.jpg",
     "sha256": "152693a86e09f1c529391f9378ff2be960d782f797bab381ad622afebb19de0b"
    },
    "all_pixels/shades_of_gray": {
     "file": "assets/warm_all_pixels_shades_of_gray.jpg",
     "sha256": "e6de4074467350979b309ff0921849f6db5c85022e01c64ec7a2ae7ac2123dab"
    },
    "emitters_excluded/gray_world": {
     "file": "assets/warm_emitters_excluded_gray_world.jpg",
     "sha256": "a7e1e83434f4f6dfb7e32dcbae1a3d7ce32df66fca8b6fdc08552fac34b5f0cc"
    },
    "emitters_excluded/white_patch": {
     "file": "assets/warm_emitters_excluded_white_patch.jpg",
     "sha256": "cfbcfdde9f1213946cba7a8c64fddc5f3b1cfee288eb28093ab80bf223b46aaa"
    },
    "emitters_excluded/shades_of_gray": {
     "file": "assets/warm_emitters_excluded_shades_of_gray.jpg",
     "sha256": "69993e26fbde1441c481c4350ea7c57384d56de4c05962f3013cdf5138210ec6"
    }
   }
  },
  "neutral": {
   "light": [
    1.0,
    1.0,
    1.0
   ],
   "truth": [
    0.5773502691896258,
    0.5773502691896258,
    0.5773502691896258
   ],
   "clipped_fraction": 0.049320625,
   "results": {
    "all_pixels": {
     "valid_fraction": 1.0,
     "known_light_card_cast_deg": 2.3592766044168805,
     "methods": {
      "gray_world": {
       "raw": [
        0.16503430767058208,
        0.146733320161818,
        0.12949921266820397
       ],
       "prediction": [
        0.6446601687547766,
        0.5731725013581996,
        0.5058523010799177
       ],
       "error_deg": 5.633612337222345,
       "card_cast_deg": 7.9850595447994746
      },
      "white_patch": {
       "raw": [
        1.0,
        1.0,
        1.0
       ],
       "prediction": [
        0.5773502691896258,
        0.5773502691896258,
        0.5773502691896258
       ],
       "error_deg": 0.0,
       "card_cast_deg": 2.3592766044168805
      },
      "shades_of_gray": {
       "raw": [
        0.6020451420270415,
        0.5593720010149539,
        0.5557507766778212
       ],
       "prediction": [
        0.6068539985250113,
        0.5638400043158464,
        0.5601898553234536
       ],
       "error_deg": 2.103331453399121,
       "card_cast_deg": 4.125079400838649
      }
     }
    },
    "emitters_excluded": {
     "valid_fraction": 0.947718125,
     "known_light_card_cast_deg": 2.3592766044168805,
     "methods": {
      "gray_world": {
       "raw": [
        0.12674574840188443,
        0.11405990871044067,
        0.09678494435941055
       ],
       "prediction": [
        0.6464476931642791,
        0.581745469162391,
        0.4936371026489109
       ],
       "error_deg": 6.227418929519885,
       "card_cast_deg": 8.783285676473223
      },
      "white_patch": {
       "raw": [
        0.9999971553022481,
        0.999949427644254,
        0.9980619251434656
       ],
       "prediction": [
        0.5777319081619766,
        0.5777043342926123,
        0.5766138607691037
       ],
       "error_deg": 0.05167138543219249,
       "card_cast_deg": 2.4103914501780466
      },
      "shades_of_gray": {
       "raw": [
        0.44420690797412676,
        0.39031422381700304,
        0.34838807666706856
       ],
       "prediction": [
        0.6472272179027562,
        0.5687034232337215,
        0.5076153512336926
       ],
       "error_deg": 5.680252290925796,
       "card_cast_deg": 7.934323393046703
      }
     }
    },
    "neon_off": {
     "valid_fraction": 1.0,
     "known_light_card_cast_deg": 0.013375067773811646,
     "methods": {
      "gray_world": {
       "raw": [
        0.1252422371656807,
        0.10679772851604218,
        0.07622815204678073
       ],
       "prediction": [
        0.6904607276640417,
        0.5887761111014362,
        0.4202459691060834
       ],
       "error_deg": 11.12847682677587,
       "card_cast_deg": 12.045273953464052
      },
      "white_patch": {
       "raw": [
        1.0,
        1.0,
        1.0
       ],
       "prediction": [
        0.5773502691896258,
        0.5773502691896258,
        0.5773502691896258
       ],
       "error_deg": 0.0,
       "card_cast_deg": 0.013375067773811646
      },
      "shades_of_gray": {
       "raw": [
        0.5541829024237658,
        0.5120463807093527,
        0.46105200593063367
       ],
       "prediction": [
        0.6267340788716812,
        0.5790812299511535,
        0.5214108969892408
       ],
       "error_deg": 4.277489119063371,
       "card_cast_deg": 4.319999563734604
      }
     }
    }
   },
   "images": {
    "observed": {
     "file": "assets/neutral_observed.jpg",
     "sha256": "4284a793a1176a22eba4e3272645dbf6429bc14c21cdb09c69b7af2c92842e83"
    },
    "known": {
     "file": "assets/neutral_known.jpg",
     "sha256": "4284a793a1176a22eba4e3272645dbf6429bc14c21cdb09c69b7af2c92842e83"
    },
    "all_pixels/gray_world": {
     "file": "assets/neutral_all_pixels_gray_world.jpg",
     "sha256": "b60e064da6c16f47ee15ff2e24c2e3c11e852f04e405530ed33cc20932995ad6"
    },
    "all_pixels/white_patch": {
     "file": "assets/neutral_all_pixels_white_patch.jpg",
     "sha256": "4284a793a1176a22eba4e3272645dbf6429bc14c21cdb09c69b7af2c92842e83"
    },
    "all_pixels/shades_of_gray": {
     "file": "assets/neutral_all_pixels_shades_of_gray.jpg",
     "sha256": "6489a7c2af0c22ea3a2c9374f40ee4513278cad66c44763ecc6f2a8b7dbc54a1"
    },
    "emitters_excluded/gray_world": {
     "file": "assets/neutral_emitters_excluded_gray_world.jpg",
     "sha256": "64272e9a3126cc6ad0bbb66b3efedf25cf302d63657df0e8e7b7f93a01ee1f46"
    },
    "emitters_excluded/white_patch": {
     "file": "assets/neutral_emitters_excluded_white_patch.jpg",
     "sha256": "2d2e34f538f7d8aa89a33df88bf9ca4e5c03363fb4aee191bf58ccdc1c713191"
    },
    "emitters_excluded/shades_of_gray": {
     "file": "assets/neutral_emitters_excluded_shades_of_gray.jpg",
     "sha256": "fcb3ad6783864b1a7b0a0a8bad2ea6faa7ecccb102405e5fe665f04423709cdc"
    }
   }
  },
  "cool": {
   "light": [
    0.7159536502621493,
    1.0463937965369874,
    1.3768339428118255
   ],
   "truth": [
    0.38251842611872483,
    0.5590653920196748,
    0.7356123579206246
   ],
   "clipped_fraction": 0.047191875,
   "results": {
    "all_pixels": {
     "valid_fraction": 1.0,
     "known_light_card_cast_deg": 1.1580039053558224,
     "methods": {
      "gray_world": {
       "raw": [
        0.13407746375978535,
        0.15104942221875783,
        0.15434057763273448
       ],
       "prediction": [
        0.5274647644362839,
        0.5942329581323028,
        0.6071804622577281
       ],
       "error_deg": 11.295652214218645,
       "card_cast_deg": 12.81748953132457
      },
      "white_patch": {
       "raw": [
        1.0,
        1.0,
        1.0
       ],
       "prediction": [
        0.5773502691896258,
        0.5773502691896258,
        0.5773502691896258
       ],
       "error_deg": 14.458287920298035,
       "card_cast_deg": 15.483728733548112
      },
      "shades_of_gray": {
       "raw": [
        0.5699679637912586,
        0.5639929870216096,
        0.5810030238499382
       ],
       "prediction": [
        0.5756030482325807,
        0.5695689988469763,
        0.5867472082744104
       ],
       "error_deg": 14.017075416208106,
       "card_cast_deg": 14.990568546848419
      }
     }
    },
    "emitters_excluded": {
     "valid_fraction": 0.949848125,
     "known_light_card_cast_deg": 1.1580039053558224,
     "methods": {
      "gray_world": {
       "raw": [
        0.09840991402748536,
        0.11828764440814585,
        0.11959071623931058
       ],
       "prediction": [
        0.5049756311978275,
        0.6069752065957977,
        0.6136617231621544
       ],
       "error_deg": 10.28928379926748,
       "card_cast_deg": 11.896297974124927
      },
      "white_patch": {
       "raw": [
        0.9999328220800018,
        0.9999207628423825,
        0.9999754746443962
       ],
       "prediction": [
        0.5773443810065964,
        0.5773374182057711,
        0.5773690078793671
       ],
       "error_deg": 14.457290208931054,
       "card_cast_deg": 15.482671093667227
      },
      "shades_of_gray": {
       "raw": [
        0.3762726386975825,
        0.39076828604421715,
        0.40353715841311133
       ],
       "prediction": [
        0.5565267090827838,
        0.5779665218254025,
        0.596852344995421
       ],
       "error_deg": 12.824440109112492,
       "card_cast_deg": 14.05993359430653
      }
     }
    },
    "neon_off": {
     "valid_fraction": 1.0,
     "known_light_card_cast_deg": 0.014255324484807352,
     "methods": {
      "gray_world": {
       "raw": [
        0.09398644224946467,
        0.11115129736387522,
        0.10142532862257696
       ],
       "prediction": [
        0.5297625334032399,
        0.6265136914774406,
        0.5716924458076138
       ],
       "error_deg": 13.23228404456369,
       "card_cast_deg": 13.728409282728485
      },
      "white_patch": {
       "raw": [
        1.0,
        1.0,
        1.0
       ],
       "prediction": [
        0.5773502691896258,
        0.5773502691896258,
        0.5773502691896258
       ],
       "error_deg": 14.458287920298035,
       "card_cast_deg": 14.446091805868319
      },
      "shades_of_gray": {
       "raw": [
        0.5002482660077802,
        0.5193325913790336,
        0.51650174867399
       ],
       "prediction": [
        0.5639921878330146,
        0.5855083252208512,
        0.582316763592122
       ],
       "error_deg": 13.727761003511787,
       "card_cast_deg": 13.888968365362269
      }
     }
    }
   },
   "images": {
    "observed": {
     "file": "assets/cool_observed.jpg",
     "sha256": "dde8546fc216d06e1732550fd658e2ab593d5efa060f3583d773d21f290a0e70"
    },
    "known": {
     "file": "assets/cool_known.jpg",
     "sha256": "5f45e73159fe4ecfe02e9d2d196a2efc1b1308bcc206f82f7d8e97f578657ba3"
    },
    "all_pixels/gray_world": {
     "file": "assets/cool_all_pixels_gray_world.jpg",
     "sha256": "ba03dc93358377b88748619913475c38775d2a92d010b97d4ff6032dc450fe01"
    },
    "all_pixels/white_patch": {
     "file": "assets/cool_all_pixels_white_patch.jpg",
     "sha256": "dde8546fc216d06e1732550fd658e2ab593d5efa060f3583d773d21f290a0e70"
    },
    "all_pixels/shades_of_gray": {
     "file": "assets/cool_all_pixels_shades_of_gray.jpg",
     "sha256": "0435545fdb9ebc6b25277cb4bf22d01b71d6c729d140c8f5927a76d66ff49ee4"
    },
    "emitters_excluded/gray_world": {
     "file": "assets/cool_emitters_excluded_gray_world.jpg",
     "sha256": "e906d577bb698bc796075cc6c3a1e105fa08f28bd737388835e136cb5e009c18"
    },
    "emitters_excluded/white_patch": {
     "file": "assets/cool_emitters_excluded_white_patch.jpg",
     "sha256": "48d67be0cbe76526706f90323f24f85ff1b90f6fe5ebfc7b364d19c2f9e9974b"
    },
    "emitters_excluded/shades_of_gray": {
     "file": "assets/cool_emitters_excluded_shades_of_gray.jpg",
     "sha256": "abd3b295adeb145cd24645e387767e9bef47b45b1c9cea9edcb2c8da875cd53c"
    }
   }
  }
 },
 "layers": {
  "key": {
   "file": "assets/layer_key.jpg",
   "sha256": "ad6a18f6396854ab689054b6b173966b921b34b43df529b56b2d2e8a78aa4a29"
  },
  "other": {
   "file": "assets/layer_other.jpg",
   "sha256": "c334daa94f7bf0701cc624ac51420f8a67e1ba99d10675be17073180e3295888"
  },
  "mask": {
   "file": "assets/layer_mask.jpg",
   "sha256": "9d8befe9847a85a290c604032cb1ef439c7c3b7249606c68207e9e5f9a863fd2"
  }
 }
};
