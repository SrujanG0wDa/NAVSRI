var APP_DATA = {
  "scenes": [
    {
      "id": "0-main-entrance",
      "name": "Main Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "yaw": -0.05531208975950719,
        "pitch": -0.12005452528507377,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.040744733556522306,
          "pitch": 0.32527508810885664,
          "rotation": 0,
          "target": "1-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-entrance",
      "name": "Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": 2.018262243882778,
        "pitch": 0.023605889142539027,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 2.1476492494477455,
          "pitch": 0.19114402996535773,
          "rotation": 0,
          "target": "2-garden-view"
        },
        {
          "yaw": 2.7737898355572908,
          "pitch": 0.2624396971704659,
          "rotation": 13.351768777756625,
          "target": "3-temple"
        },
        {
          "yaw": 1.1925826480820803,
          "pitch": 0.2389670691655148,
          "rotation": 5.497787143782138,
          "target": "4-srinivas-institute-of-nursing-school"
        },
        {
          "yaw": 1.466287671792628,
          "pitch": 0.19171757422722635,
          "rotation": 6.283185307179586,
          "target": "5-path-to-engineering-main"
        },
        {
          "yaw": -0.398441914968254,
          "pitch": 0.31593875150804,
          "rotation": 0,
          "target": "0-main-entrance"
        
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-garden-view",
      "name": "Garden View",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": 0.331474353919317,
        "pitch": -0.14818230840285018,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
           "yaw": 3.006996505577476,
          "pitch": 0.34686216963741856,
          "rotation": 0,
          "target": "1-entrance"
        },
        {
          "yaw": 0.006996505577476,
          "pitch": 0.34686216963741856,
          "rotation": 0,
          "target": "7-srinivas-institute-of-technology-engineering-block"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-temple",
      "name": "Temple",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": -0.07301887326918077,
        "pitch": -0.16252539867959825,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 3.006996505577476,
          "pitch": 0.34686216963741856,
          "rotation": 0,
          "target": "1-entrance"
        },
        {
          "yaw": -2.888624331902765,
          "pitch": 0.46613322969974647,
          "rotation": 0.7853981633974483,
          "target": "7-srinivas-institute-of-technology-engineering-block"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-srinivas-institute-of-nursing-school",
      "name": "Srinivas Institute of Nursing School",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": -0.04452370540800388,
        "pitch": -0.3078715467207864,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.4217778890817598,
          "pitch": 0.523315557947976,
          "rotation": 0.7853981633974483,
          "target": "5-path-to-engineering-main"
        },
        {
          "yaw": -1.404176740354952,
          "pitch": 0.5699368943808558,
          "rotation": 5.497787143782138,
          "target": "1-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-path-to-engineering-main",
      "name": "Path to Engineering Main",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.4232068033379264,
        "pitch": -0.042458557550133946,
        "fov": 1.3622779183747855
      },
      "linkHotspots": [
        {
          "yaw": -2.7073751830055066,
          "pitch": 0.2401531512683519,
          "rotation": 6.283185307179586,
          "target": "1-entrance"
        },
        {
          "yaw": -2.275358138512269,
          "pitch": 0.27424006899095055,
          "rotation": 0,
          "target": "4-srinivas-institute-of-nursing-school"
        },
        {
          "yaw": 1.9453782357760163,
          "pitch": 0.4869875251341398,
          "rotation": 0,
          "target": "6-path-to--engineering-main-block"
        },
        {
          "yaw": 0.6099578656497364,
          "pitch": 0.25961788963989285,
          "rotation": 0,
          "target": "15-stationery-shop"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-path-to--engineering-main-block",
      "name": "Path To  Engineering Main Block",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.946082519731636,
        "pitch": -0.05459930251760525,
        "fov": 1.3622779183747855
      },
      "linkHotspots": [
        {
          "yaw": -2.5311188212846094,
          "pitch": 0.6331374130859828,
          "rotation": 0,
          "target": "5-path-to-engineering-main"
        },
        {
          "yaw": 1.101214431078347,
          "pitch": 0.39513140781652467,
          "rotation": 0,
          "target": "7-srinivas-institute-of-technology-engineering-block"
        },
        {
          "yaw": 0.6226477629549088,
          "pitch": 0.184224322479011,
          "rotation": 0,
          "target": "8-engineering-main-stage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-srinivas-institute-of-technology-engineering-block",
      "name": "Srinivas Institute of Technology (Engineering Block)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": -0.014245910430563669,
        "pitch": -0.14016748418262992,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.7816506206846974,
          "pitch": 0.3874479718398849,
          "rotation": 5.497787143782138,
          "target": "6-path-to--engineering-main-block"
        },
        {
          "yaw": 0.011298967530303017,
          "pitch": 0.3264471799167499,
          "rotation": 0,
          "target": "8-engineering-main-stage"
        },
        {
          "yaw": 0.7034409640629136,
          "pitch": 0.3416587287018551,
          "rotation": 0,
          "target": "10-engineering-office-entrance"
        },
        {
          "yaw": 1.426824186114576,
          "pitch": 0.3626314614561146,
          "rotation": 0,
          "target": "33-way-to-girls-hostel"
        },
        {
          "yaw": -1.398441914968254,
          "pitch": 0.41593875150804,
          "rotation": 0,
          "target": "4-srinivas-institute-of-nursing-school"
        },
        {
          "yaw": 3.1313889404580335,
          "pitch": 0.32214261000023114,
          "rotation": 0,
          "target": "3-temple"
        },
         {
          "yaw": 4.1313889404580335,
          "pitch": 0.42214261000023114,
          "rotation": 0,
          "target": "2-garden-view"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-engineering-main-stage",
      "name": "Engineering Main Stage",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.0641141357875128,
        "pitch": -0.13766613877760037,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.2000480670846123,
          "pitch": 0.1435263809434435,
          "rotation": 0,
          "target": "16-ramp-wayway-to-first-floor"
        },
        {
          "yaw": -0.5266347445290478,
          "pitch": 0.18648477789623996,
          "rotation": 0,
          "target": "13-engineering-office-ii"
        },
        {
          "yaw": 0.44206202501230507,
          "pitch": 0.14262420710272572,
          "rotation": 0,
          "target": "9-engineering-block-ii"
        },
        {
          "yaw": 0.7962363410742643,
          "pitch": 0.2576667791035465,
          "rotation": 0.7853981633974483,
          "target": "10-engineering-office-entrance"
        },
        {
          "yaw": 3.1069708209165157,
          "pitch": 0.4237259393457844,
          "rotation": 0,
          "target": "7-srinivas-institute-of-technology-engineering-block"
        },
        {
          "yaw": -1.3812154248150783,
          "pitch": 0.39874325023323287,
          "rotation": 0,
          "target": "6-path-to--engineering-main-block"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-engineering-block-ii",
      "name": "Engineering Block II",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.1645999792175399,
          "pitch": 0.5888679085858133,
          "rotation": 0.7853981633974483,
          "target": "8-engineering-main-stage"
        },
        {
          "yaw": -0.39611056831553704,
          "pitch": 0.2220945275634083,
          "rotation": 0,
          "target": "31-badminton-court"
        },
        {
          "yaw": -0.9320024872385169,
          "pitch": 0.23978370374550906,
          "rotation": 5.497787143782138,
          "target": "37-engineering-block-ii-ground-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-engineering-office-entrance",
      "name": "Engineering Office Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.20480904487677165,
        "pitch": -0.1772393638344738,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.17632682687688117,
          "pitch": 0.3703353967056948,
          "rotation": 0,
          "target": "11-administrative-officesoffice---i"
        },
        {
          "yaw": 1.79649573815764,
          "pitch": 0.1339235453426113,
          "rotation": 0,
          "target": "32-pharmacy-block"
        },
        {
          "yaw": 1.5472760182237852,
          "pitch": 0.17202165530026647,
          "rotation": 5.497787143782138,
          "target": "33-way-to-girls-hostel"
        },
        {
          "yaw": 3.1405796428479054,
          "pitch": 0.37328901932409053,
          "rotation": 0,
          "target": "36-srinivas-college-of-pharmacy"
        },
        {
          "yaw": -1.3023735387599302,
          "pitch": 0.17832219801861982,
          "rotation": 0,
          "target": "8-engineering-main-stage"
        },
        {
          "yaw": -1.8182971103798717,
          "pitch": 0.1596713029341803,
          "rotation": 0,
          "target": "7-srinivas-institute-of-technology-engineering-block"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-administrative-officesoffice---i",
      "name": "Administrative Offices,Office - I",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.3117637055426954,
          "pitch": 0.4634374760591875,
          "rotation": 0,
          "target": "12-principal-office"
        },
        {
          "yaw": 0.7594676227771266,
          "pitch": 0.483674019531513,
          "rotation": 0.7853981633974483,
          "target": "36-srinivas-college-of-pharmacy"
        },
        {
          "yaw": -2.608218210050577,
          "pitch": 0.61236008978819,
          "rotation": 0,
          "target": "8-engineering-main-stage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-principal-office",
      "name": "Principal Office",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.03975284480461383,
        "pitch": -0.06063451920653051,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -2.2172649412373264,
          "pitch": 0.6147720772846235,
          "rotation": 0,
          "target": "11-administrative-officesoffice---i"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-engineering-office-ii",
      "name": "Engineering Office II",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.11398068584451693,
        "pitch": 0,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -1.577099360328642,
          "pitch": 0.529718570961645,
          "rotation": 0,
          "target": "14-way-to--administrative-officecorridor"
        },
        {
          "yaw": 1.3345823484238792,
          "pitch": 0.6482812068265051,
          "rotation": 0,
          "target": "11-administrative-officesoffice---i"
        },
        {
          "yaw": 3.1013418294804973,
          "pitch": 0.9300248168814385,
          "rotation": 0,
          "target": "8-engineering-main-stage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-way-to--administrative-officecorridor",
      "name": "Way to  Administrative Office,Corridor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.6268542425065746,
        "pitch": 0.1503745088786328,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -0.7127595692286199,
          "pitch": 0.21053522598978702,
          "rotation": 0,
          "target": "15-stationery-shop"
        },
        {
          "yaw": 2.392634035055824,
          "pitch": 0.5032995724761395,
          "rotation": 0,
          "target": "13-engineering-office-ii"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-stationery-shop",
      "name": "Stationery Shop",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.5360654131125351,
        "pitch": -0.002332096892558866,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.4415275674424297,
          "pitch": 0.3911124321487911,
          "rotation": 0,
          "target": "17-first-floor"
        },
        {
          "yaw": 2.0105314405956483,
          "pitch": 0.48577686553522526,
          "rotation": 0,
          "target": "14-way-to--administrative-officecorridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-ramp-wayway-to-first-floor",
      "name": "Ramp Way,Way to First Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.2119328377421681,
        "pitch": -0.013992581355353195,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.5014241870140665,
          "pitch": 0.5297369333028179,
          "rotation": 0,
          "target": "8-engineering-main-stage"
        },
        {
          "yaw": -0.22077391205120023,
          "pitch": 0.3526302127857299,
          "rotation": 0,
          "target": "17-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-first-floor",
      "name": "First Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.10507594476295168,
        "pitch": 0.382463890379654,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.35035110495895694,
          "pitch": 0.5289636659854242,
          "rotation": 0,
          "target": "16-ramp-wayway-to-first-floor"
        },
        {
          "yaw": 1.3115564156207355,
          "pitch": 0.6126024230855229,
          "rotation": 12.566370614359176,
          "target": "18-computer-center"
        },
        {
          "yaw": -0.40720432467742107,
          "pitch": 0.27327481874204906,
          "rotation": 0,
          "target": "20-second-floor---centre-for-future-skills"
        },
        {
          "yaw": -1.3387044513260289,
          "pitch": 0.6364033027417051,
          "rotation": 0,
          "target": "19-physics-laboratory"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-computer-center",
      "name": "Computer Center",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.4933226559208279,
        "pitch": 0.09328387570235463,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -0.08432816941403232,
          "pitch": 0.291987779329574,
          "rotation": 0,
          "target": "43-department-of-computer-science-and-engineering"
        },
        {
          "yaw": -1.5871053218378393,
          "pitch": 0.6201010398273397,
          "rotation": 0,
          "target": "17-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-physics-laboratory",
      "name": "Physics Laboratory",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.472020858601695,
        "pitch": 0.004078473068926058,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 3.1223425100720092,
          "pitch": 0.47986497531820227,
          "rotation": 0.7853981633974483,
          "target": "17-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-second-floor---centre-for-future-skills",
      "name": "Second Floor - Centre For Future Skills",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.06234015045852459,
        "pitch": 0.1445991250253229,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.7983513937079998,
          "pitch": 0.680761950957951,
          "rotation": 14.137166941154074,
          "target": "22-lab-5-to-7"
        },
        {
          "yaw": -0.8962855717716103,
          "pitch": 0.6734509629819829,
          "rotation": 10.995574287564278,
          "target": "21-labs-1-to-4"
        },
        {
          "yaw": 2.709184989358901,
          "pitch": 0.3616305314112225,
          "rotation": 0,
          "target": "23-third-floor"
        },
        {
          "yaw": -2.564722179269282,
          "pitch": 0.7333490117225807,
          "rotation": 0,
          "target": "17-first-floor"
        },
        {
          "yaw": -1.5809582216474567,
          "pitch": 0.21253462615256602,
          "rotation": 4.71238898038469,
          "target": "52-department-of-training-and-placement"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "21-labs-1-to-4",
      "name": "Labs 1 to 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.577105862065821,
          "pitch": 0.42461323567898646,
          "rotation": 0,
          "target": "20-second-floor---centre-for-future-skills"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "22-lab-5-to-7",
      "name": "Lab 5 to 7",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.5463968273421571,
        "pitch": 0.08394757948093456,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 1.4335210436492076,
          "pitch": 0.31051083605936824,
          "rotation": 12.566370614359176,
          "target": "17-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "23-third-floor",
      "name": "Third Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.0603374830028649,
        "pitch": 0.18848842649678588,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.21797421061620348,
          "pitch": 0.5518512947144192,
          "rotation": 0,
          "target": "20-second-floor---centre-for-future-skills"
        },
        {
          "yaw": -0.4715383038688472,
          "pitch": 0.3193723812419229,
          "rotation": 0,
          "target": "27-fourth-floor"
        },
        {
          "yaw": -1.2407258945397892,
          "pitch": 0.5661232803333398,
          "rotation": 0,
          "target": "24-ece-laboratoriesnexus-club"
        },
        {
          "yaw": 1.3204190277069596,
          "pitch": 0.20659191073681704,
          "rotation": 5.497787143782138,
          "target": "57-department-of-electronics-and-communication-engineering-hod-and--faculty-cabin"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "24-ece-laboratoriesnexus-club",
      "name": "ECE Laboratories,Nexus Club",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.11526367165724949,
        "pitch": -0.03034144826797025,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 1.4782493902965452,
          "pitch": 0.554829131244496,
          "rotation": 0,
          "target": "23-third-floor"
        },
        {
          "yaw": -1.2912750961531874,
          "pitch": 0.40225919138788413,
          "rotation": 0,
          "target": "25-department-of-artificial-intelligence-and-data-science"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "25-department-of-artificial-intelligence-and-data-science",
      "name": "Department of Artificial Intelligence and Data Science",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.2137137859584861,
        "pitch": -0.006996290677676598,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.07949500729354853,
          "pitch": 0.45369224187912316,
          "rotation": 0,
          "target": "26-department-of-artificial-intelligence-and-data-science-hod-and-faculty-cabin"
        },
        {
          "yaw": 1.1217493381499537,
          "pitch": 0.2095409007432565,
          "rotation": 7.0685834705770345,
          "target": "30-department-of-computer-science-and-business-system-hod-and-faculty-cabin"
        },
        {
          "yaw": 1.5397551570320775,
          "pitch": 0.3240947084705734,
          "rotation": 0,
          "target": "22-lab-5-to-7"
        },
        {
          "yaw": -3.038294344639544,
          "pitch": 0.6249454956183786,
          "rotation": 0,
          "target": "24-ece-laboratoriesnexus-club"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "26-department-of-artificial-intelligence-and-data-science-hod-and-faculty-cabin",
      "name": "Department of Artificial Intelligence and Data Science Hod and Faculty Cabin",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.4838581594129785,
        "pitch": 0.05564455541786728,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 3.0920422009009396,
          "pitch": 0.684189628241267,
          "rotation": 0,
          "target": "25-department-of-artificial-intelligence-and-data-science"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "27-fourth-floor",
      "name": "Fourth Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.4855550657700505,
        "pitch": 0.07468422681738573,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -1.2523916615233333,
          "pitch": 0.2944988730451694,
          "rotation": 12.566370614359176,
          "target": "29-department-of-computer-science-and-business-systemwrkube"
        },
        {
          "yaw": 1.7415706888250577,
          "pitch": 0.46957111296230103,
          "rotation": 0,
          "target": "28-engineering-block-auditorium"
        },
        {
          "yaw": 1.3964326712220725,
          "pitch": 0.3917991192372039,
          "rotation": 4.71238898038469,
          "target": "23-third-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "28-engineering-block-auditorium",
      "name": "Engineering Block Auditorium",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.9827051324757132,
          "pitch": 0.20097223033248568,
          "rotation": 0,
          "target": "27-fourth-floor"
        },
        {
          "yaw": -2.7690761968081183,
          "pitch": 0.17170183215322155,
          "rotation": 0.7853981633974483,
          "target": "61-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning-faculty-cabins"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "29-department-of-computer-science-and-business-systemwrkube",
      "name": "Department of Computer Science and Business system,wrkube",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.5829705982590667,
        "pitch": 0.030324984106190556,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -1.3128693758809469,
          "pitch": 0.3555138137906493,
          "rotation": 0,
          "target": "30-department-of-computer-science-and-business-system-hod-and-faculty-cabin"
        },
        {
          "yaw": 1.7024371391841164,
          "pitch": 0.5847227547836376,
          "rotation": 0,
          "target": "27-fourth-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "30-department-of-computer-science-and-business-system-hod-and-faculty-cabin",
      "name": "Department of Computer Science and Business system Hod and Faculty Cabin",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.681563256018622,
        "pitch": -0.010854746818045768,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -0.5996579596538236,
          "pitch": 0.40398552096102236,
          "rotation": 0.7853981633974483,
          "target": "25-department-of-artificial-intelligence-and-data-science"
        },
        {
          "yaw": 1.2298163669610673,
          "pitch": 0.5502753713820692,
          "rotation": 0,
          "target": "29-department-of-computer-science-and-business-systemwrkube"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "31-badminton-court",
      "name": "Badminton Court",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.354710880442699,
        "pitch": 0.08691288759531623,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -2.962532597532233,
          "pitch": 0.46953116833854125,
          "rotation": 0,
          "target": "9-engineering-block-ii"
        },
        {
          "yaw": 0.25013788500293543,
          "pitch": 0.28608723250901846,
          "rotation": 0,
          "target": "33-way-to-girls-hostel"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "32-pharmacy-block",
      "name": "Pharmacy Block",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.6462916055035652,
          "pitch": 0.5827624953958708,
          "rotation": 0,
          "target": "33-way-to-girls-hostel"
        },
        {
          "yaw": -1.352199590549315,
          "pitch": 0.5334686132427517,
          "rotation": 0,
          "target": "10-engineering-office-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "33-way-to-girls-hostel",
      "name": "Way to Girls Hostel",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.015236709280511462,
          "pitch": 0.32179189850216616,
          "rotation": 0,
          "target": "32-pharmacy-block"
        },
        {
          "yaw": 1.272904922844356,
          "pitch": 0.6724731748347033,
          "rotation": 0,
          "target": "31-badminton-court"
        },
        {
          "yaw": 3.1218848194321023,
          "pitch": 0.7679345151391352,
          "rotation": 0,
          "target": "34-borewellway-to-girls-hostel-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "34-borewellway-to-girls-hostel-",
      "name": "Borewell,Way To Girls Hostel ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.400713348672177,
        "pitch": 0.11674937936519925,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.14344518289473385,
          "pitch": 0.41972270590098404,
          "rotation": 0,
          "target": "35-path-to-girls-hostel"
        },
        {
          "yaw": 1.7959741076650975,
          "pitch": 0.44998769651171067,
          "rotation": 0,
          "target": "33-way-to-girls-hostel"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "35-path-to-girls-hostel",
      "name": "Path to Girls Hostel",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.8479502433288744,
        "pitch": -0.02361727413944692,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 1.1358351738846952,
          "pitch": 0.4988258842955453,
          "rotation": 0,
          "target": "34-borewellway-to-girls-hostel-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "36-srinivas-college-of-pharmacy",
      "name": "Srinivas College of Pharmacy",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.1073665878240178,
        "pitch": -0.024710663506457564,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 2.5640818098406672,
          "pitch": 0.21716762732505757,
          "rotation": 0,
          "target": "70-pedestrian-paths-to-other-block"
        },
        {
          "yaw": -0.3666149962336096,
          "pitch": 0.546989481817354,
          "rotation": 0,
          "target": "10-engineering-office-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "37-engineering-block-ii-ground-floor",
      "name": "Engineering Block-II Ground Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.2848900767110365,
        "pitch": 0.09523606342790814,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.5971284357662157,
          "pitch": 0.40739532119537714,
          "rotation": 0.7853981633974483,
          "target": "9-engineering-block-ii"
        },
        {
          "yaw": -2.452289283206504,
          "pitch": 0.472024509187591,
          "rotation": 0,
          "target": "38-block-ii-ground-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "38-block-ii-ground-floor",
      "name": "Block-II Ground Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.4173691367488175,
        "pitch": -0.07672266007575779,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.6990317484095208,
          "pitch": 0.4029758172753404,
          "rotation": 0.7853981633974483,
          "target": "37-engineering-block-ii-ground-floor"
        },
        {
          "yaw": 1.7129934736126566,
          "pitch": 0.7286512427019876,
          "rotation": 1.5707963267948966,
          "target": "39-block--ii-seminar-hall"
        },
        {
          "yaw": -0.6218765248687284,
          "pitch": 0.37289490981085827,
          "rotation": 6.283185307179586,
          "target": "40-block-ii-ground-floor--class-rooms"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "39-block--ii-seminar-hall",
      "name": "Block -II Seminar Hall",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.9061965298230845,
        "pitch": 0.1587861844544527,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -2.5320368374707467,
          "pitch": 0.2604705983309792,
          "rotation": 0.7853981633974483,
          "target": "41-staircase--way-to-first-floor"
        },
        {
          "yaw": -0.7780637711779264,
          "pitch": 0.6927499054017439,
          "rotation": 0,
          "target": "38-block-ii-ground-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "40-block-ii-ground-floor--class-rooms",
      "name": "Block-II Ground Floor  Class Rooms",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.4994311875551798,
        "pitch": 0.0981146478369439,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -0.8345657594779556,
          "pitch": 0.5127143849852285,
          "rotation": 0,
          "target": "38-block-ii-ground-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "41-staircase--way-to-first-floor",
      "name": "StairCase -Way to First Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.3348182646683071,
        "pitch": 0.32223085655438943,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -0.01559914296574405,
          "pitch": 0.3206747191317305,
          "rotation": 0,
          "target": "42-block--ii-first-floor"
        },
        {
          "yaw": 0.9865143351153751,
          "pitch": 0.649680710007317,
          "rotation": 0,
          "target": "38-block-ii-ground-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "42-block--ii-first-floor",
      "name": "Block -II First Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.165666169859029,
        "pitch": 0.12069367719482571,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 2.000389144459535,
          "pitch": 0.5549607655572704,
          "rotation": 5.497787143782138,
          "target": "41-staircase--way-to-first-floor"
        },
        {
          "yaw": 1.2782977575189207,
          "pitch": 0.12545517060508793,
          "rotation": 0,
          "target": "47-staircase--way-to-second-floor"
        },
        {
          "yaw": 3.0119448188018305,
          "pitch": 0.39470416244923356,
          "rotation": 0,
          "target": "43-department-of-computer-science-and-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "43-department-of-computer-science-and-engineering",
      "name": "Department of Computer science and Engineering",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.24900786260529628,
        "pitch": 0.0033312112084242784,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.9319157560891522,
          "pitch": 0.1366271308231397,
          "rotation": 0,
          "target": "18-computer-center"
        },
        {
          "yaw": 1.0665565759918252,
          "pitch": 0.2816196310867216,
          "rotation": 0.7853981633974483,
          "target": "44-computer-science-and-engineering-hod-and-faculty-cabin"
        },
        {
          "yaw": 0.4068666894183224,
          "pitch": 0.677386363862226,
          "rotation": 4.71238898038469,
          "target": "45-computer-graphicsdbms-algorithm-lab"
        },
        {
          "yaw": 3.0700562523889765,
          "pitch": 0.6282694610735664,
          "rotation": 0,
          "target": "42-block--ii-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "44-computer-science-and-engineering-hod-and-faculty-cabin",
      "name": "Computer science and Engineering HOD and Faculty cabin",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.2229177752069127,
        "pitch": -0.08836056004028592,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -2.8742030412077337,
          "pitch": 0.5498813056882916,
          "rotation": 0,
          "target": "43-department-of-computer-science-and-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "45-computer-graphicsdbms-algorithm-lab",
      "name": "Computer Graphics,DBMS ,Algorithm LAB",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.1331820776930783,
        "pitch": -0.029851123898779974,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -1.153472335889992,
          "pitch": 0.47580911356121547,
          "rotation": 0,
          "target": "46-computer-graphicsdbms-algorithm-lab--inside"
        },
        {
          "yaw": 1.6428301142556894,
          "pitch": 0.45832033356439617,
          "rotation": 0.7853981633974483,
          "target": "43-department-of-computer-science-and-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "46-computer-graphicsdbms-algorithm-lab--inside",
      "name": "Computer Graphics,DBMS ,Algorithm LAB -Inside",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.5680251947079924,
        "pitch": 0.10154590060647983,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.18821186456773553,
          "pitch": 0.63668659183441,
          "rotation": 3.9269908169872414,
          "target": "45-computer-graphicsdbms-algorithm-lab"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "47-staircase--way-to-second-floor",
      "name": "StairCase -Way to Second Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.470554384333406,
        "pitch": 0.2831831940964271,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 1.0669705075550162,
          "pitch": 0.28894300811161067,
          "rotation": 0,
          "target": "48-block-ii-second-floor"
        },
        {
          "yaw": 2.083624281332753,
          "pitch": 0.7153017899883398,
          "rotation": 0,
          "target": "42-block--ii-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "48-block-ii-second-floor",
      "name": "Block-II Second Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.669014991021248,
        "pitch": 0.00971897664537913,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 2.8754990686646904,
          "pitch": 0.161153618285649,
          "rotation": 0,
          "target": "55-block-ii--third-floor"
        },
        {
          "yaw": 1.7650883976069949,
          "pitch": 0.45470694691483615,
          "rotation": 5.497787143782138,
          "target": "49-block-ii-caed-laboratory"
        },
        {
          "yaw": -2.8898095407350493,
          "pitch": 0.5541441016927848,
          "rotation": 0,
          "target": "47-staircase--way-to-second-floor"
        },
        {
          "yaw": -1.7882605892768968,
          "pitch": 0.5295399519969504,
          "rotation": 0.7853981633974483,
          "target": "50-department-of-placement"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "49-block-ii-caed-laboratory",
      "name": "Block-II CAED Laboratory",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.852651100402479,
        "pitch": 0.2603272822835212,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 1.3149482623407351,
          "pitch": 0.5116295586308972,
          "rotation": 2.356194490192345,
          "target": "48-block-ii-second-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "50-department-of-placement",
      "name": "Department of Placement",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.08548551438340013,
        "pitch": -0.05597032542141278,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.8797395344220451,
          "pitch": 0.33495506785749285,
          "rotation": 0,
          "target": "52-department-of-training-and-placement"
        },
        {
          "yaw": -0.7752341530630069,
          "pitch": 0.40275517569057584,
          "rotation": 6.283185307179586,
          "target": "54-cse-web-development-data-structureproject-lab"
        },
        {
          "yaw": 2.398624976209673,
          "pitch": 0.6254199662048769,
          "rotation": 0,
          "target": "48-block-ii-second-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "51-department-of-training-and-placement--inside",
      "name": "Department of Training and Placement -Inside",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.130430376931586,
        "pitch": 0.23334384823450272,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 1.5230446530971724,
          "pitch": 0.49893969183979436,
          "rotation": 4.71238898038469,
          "target": "52-department-of-training-and-placement"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "52-department-of-training-and-placement",
      "name": "Department of Training and Placement",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.6888666952537186,
        "pitch": 0.0007977094520175143,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -1.7094928920624035,
          "pitch": 0.5041952968015249,
          "rotation": 0,
          "target": "51-department-of-training-and-placement--inside"
        },
        {
          "yaw": -0.22062466370089417,
          "pitch": 0.5581144909635505,
          "rotation": 6.283185307179586,
          "target": "50-department-of-placement"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "53-cse-web-development-data-structureproject-lab-inside",
      "name": "CSE-Web Development ,Data Structure,Project Lab-Inside",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.8197212336963808,
        "pitch": 0.10118846767896628,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.046767136685515354,
          "pitch": 0.3788447891659814,
          "rotation": 0.7853981633974483,
          "target": "54-cse-web-development-data-structureproject-lab"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "54-cse-web-development-data-structureproject-lab",
      "name": "CSE-Web Development ,Data Structure,Project Lab",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.8441694545360221,
        "pitch": 0.1026122632725901,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.8534560191964538,
          "pitch": 0.5012670573015718,
          "rotation": 0,
          "target": "53-cse-web-development-data-structureproject-lab-inside"
        },
        {
          "yaw": -2.363628509437506,
          "pitch": 0.6215632942507572,
          "rotation": 0,
          "target": "50-department-of-placement"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "55-block-ii--third-floor",
      "name": "Block II -Third Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.3980479343180434,
        "pitch": 0.0357786394753461,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -2.641569878711959,
          "pitch": 0.6710042611464004,
          "rotation": 0,
          "target": "48-block-ii-second-floor"
        },
        {
          "yaw": 3.04426905173706,
          "pitch": 0.12994334173080802,
          "rotation": 0,
          "target": "59-block-ii---fourth-floor"
        },
        {
          "yaw": -1.1534326620506334,
          "pitch": 0.4246541829367665,
          "rotation": 7.0685834705770345,
          "target": "56-department-of-electronics-and-communication-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "56-department-of-electronics-and-communication-engineering",
      "name": "Department of Electronics and Communication Engineering",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.06589453511361043,
        "pitch": 0.06296661609908938,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.610108800981406,
          "pitch": 0.33913047299952126,
          "rotation": 6.283185307179586,
          "target": "57-department-of-electronics-and-communication-engineering-hod-and--faculty-cabin"
        },
        {
          "yaw": -0.9394395623044591,
          "pitch": 0.2978564627546696,
          "rotation": 6.283185307179586,
          "target": "58-ssoscedpinnovation-cellvisl-hdl--labs"
        },
        {
          "yaw": 1.9984434897424856,
          "pitch": 0.6574845435607966,
          "rotation": 0,
          "target": "55-block-ii--third-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "57-department-of-electronics-and-communication-engineering-hod-and--faculty-cabin",
      "name": "Department of Electronics and Communication Engineering HOD and  Faculty Cabin",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.6897633797700635,
        "pitch": -0.00835868272810103,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 2.1318918182578006,
          "pitch": 0.31658902993969384,
          "rotation": 0,
          "target": "23-third-floor"
        },
        {
          "yaw": -1.054146355287294,
          "pitch": 0.5871188872480086,
          "rotation": 0,
          "target": "56-department-of-electronics-and-communication-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "58-ssoscedpinnovation-cellvisl-hdl--labs",
      "name": "SSOSC,EDP,Innovation Cell,VISL ,HDL  Labs",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.6906254457759182,
        "pitch": 0.06796080246191494,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.4144361740457789,
          "pitch": 0.5742681514697132,
          "rotation": 0,
          "target": "56-department-of-electronics-and-communication-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "59-block-ii---fourth-floor",
      "name": "Block-II - Fourth Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.11576163406085271,
        "pitch": 0.041977744066059586,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -0.28407183401526304,
          "pitch": 0.6286400619794286,
          "rotation": 0,
          "target": "55-block-ii--third-floor"
        },
        {
          "yaw": 1.0588985385569138,
          "pitch": 0.7369703217121906,
          "rotation": 0.7853981633974483,
          "target": "60-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning"
        },
        {
          "yaw": -0.8089159520677498,
          "pitch": 0.1454762497258706,
          "rotation": 0,
          "target": "65-staircase--way-to-fifth-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "60-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning",
      "name": "Department of Computer science and Design,Information Science and Engineering ,Artificial Science and Machine Learning",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.8483430068848072,
        "pitch": -0.04303656004015899,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -1.2985843958559808,
          "pitch": 0.41827766333696914,
          "rotation": 0,
          "target": "61-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning-faculty-cabins"
        },
        {
          "yaw": -2.7372837358448336,
          "pitch": 0.2801473328313513,
          "rotation": 24.347343065320914,
          "target": "64-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning-laboratories"
        },
        {
          "yaw": 0.25516032192737015,
          "pitch": 0.49714597092143364,
          "rotation": 0,
          "target": "59-block-ii---fourth-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "61-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning-faculty-cabins",
      "name": "Department of Computer science and Design,Information Science and Engineering ,Artificial Science and Machine Learning Faculty Cabins",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.950647139218738,
        "pitch": -0.007496025726080546,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 1.9644374349590237,
          "pitch": 0.5036020599646118,
          "rotation": 0,
          "target": "62-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning-hod-and-faculty-cabins"
        },
        {
          "yaw": 0.4633364707224139,
          "pitch": 0.3352071254408404,
          "rotation": 0,
          "target": "28-engineering-block-auditorium"
        },
        {
          "yaw": -2.7909069600428538,
          "pitch": 0.494792334592308,
          "rotation": 0,
          "target": "60-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "62-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning-hod-and-faculty-cabins",
      "name": "Department of Computer science and Design,Information Science and Engineering ,Artificial Science and Machine Learning HOD and Faculty Cabins",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.9739873803290102,
        "pitch": -0.03304662491514421,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -3.124813169091059,
          "pitch": 0.6483690044773418,
          "rotation": 0,
          "target": "61-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning-faculty-cabins"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "63-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning-laboratories--inside",
      "name": "Department of Computer science and Design,Information Science and Engineering ,Artificial Science and Machine Learning Laboratories -Inside",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.753625078500484,
        "pitch": 0.07308959118777736,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -1.8534237405669902,
          "pitch": 0.3581108794872545,
          "rotation": 0,
          "target": "64-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning-laboratories"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "64-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning-laboratories",
      "name": "Department of Computer science and Design,Information Science and Engineering ,Artificial Science and Machine Learning Laboratories",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.8452174239047245,
        "pitch": 0.03979508600067483,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.7580494110275726,
          "pitch": 0.53707830197086,
          "rotation": 0,
          "target": "63-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning-laboratories--inside"
        },
        {
          "yaw": -2.337052921310619,
          "pitch": 0.2899442048039589,
          "rotation": 0,
          "target": "60-department-of-computer-science-and-designinformation-science-and-engineering-artificial-science-and-machine-learning"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "65-staircase--way-to-fifth-floor",
      "name": "StairCase -Way to Fifth Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.7785149484887537,
        "pitch": 0.15637509924062698,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -3.080737172839182,
          "pitch": 0.6522679437434178,
          "rotation": 0,
          "target": "59-block-ii---fourth-floor"
        },
        {
          "yaw": 2.4769975980501506,
          "pitch": 0.16634272980990517,
          "rotation": 0,
          "target": "66-block-ii--fifth-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "66-block-ii--fifth-floor",
      "name": "Block II -Fifth Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.4551854118789045,
        "pitch": 0.09129342480499147,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 0.3974270610562627,
          "pitch": 0.3879801683751669,
          "rotation": 0,
          "target": "67-department-of-master-of-business-administration"
        },
        {
          "yaw": -0.8549534636306948,
          "pitch": 0.6667790552321868,
          "rotation": 0,
          "target": "65-staircase--way-to-fifth-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "67-department-of-master-of-business-administration",
      "name": "Department of Master of Business Administration",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.6553889436060416,
        "pitch": -0.03964564717350072,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -0.08067650327596176,
          "pitch": 0.35852612091593095,
          "rotation": 0,
          "target": "68-department-of-master-of-business-administration-hod-and-faculty-cabin"
        },
        {
          "yaw": -1.5765971492298778,
          "pitch": 0.25250205957721406,
          "rotation": 5.497787143782138,
          "target": "69-department-of-master-of-business-administration-classrooms"
        },
        {
          "yaw": 1.5045982863491965,
          "pitch": 0.5499722051274514,
          "rotation": 0,
          "target": "66-block-ii--fifth-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "68-department-of-master-of-business-administration-hod-and-faculty-cabin",
      "name": "Department of Master of Business Administration HOD and Faculty Cabin",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.721425870554718,
        "pitch": -0.030082931378512257,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -1.8200017067571732,
          "pitch": 0.38942790427008767,
          "rotation": 6.283185307179586,
          "target": "67-department-of-master-of-business-administration"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "69-department-of-master-of-business-administration-classrooms",
      "name": "Department of Master of Business Administration Classrooms",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.09908636290152,
        "pitch": 0.07096237687357032,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": 2.605860240885278,
          "pitch": 0.4944718579316394,
          "rotation": 3.9269908169872414,
          "target": "67-department-of-master-of-business-administration"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "70-pedestrian-paths-to-other-block",
      "name": "Pedestrian Paths To Other Block",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.1060027610587895,
        "pitch": 0.1419575700371425,
        "fov": 1.5485123366590539
      },
      "linkHotspots": [
        {
          "yaw": -0.32617025631104823,
          "pitch": 0.37239709520325803,
          "rotation": 0,
          "target": "36-srinivas-college-of-pharmacy"
        },
        {
          "yaw": -0.6421825685435252,
          "pitch": 0.2253997865157853,
          "rotation": 0.7853981633974483,
          "target": "10-engineering-office-entrance"
        },
        {
          "yaw": -1.2079732153364198,
          "pitch": 0.1800203128841158,
          "rotation": 5.497787143782138,
          "target": "3-temple"
        },
        {
          "yaw": -2.721809892836893,
          "pitch": 0.026439437541535327,
          "rotation": 0,
          "target": "29-way-to-library-block-"
        },
        {
          "yaw": -2.827534025270179,
          "pitch": 0.13257731220078206,
          "rotation": 5.497787143782138,
          "target": "2-way-to-srinivas-school-of-architecture"
        },
        {
          "yaw": -2.5863413778251587,
          "pitch": 0.09541235290716443,
          "rotation": 0.7853981633974483,
          "target": "74-mechanical-block--canteen"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.0457033884880342,
          "pitch": -0.05445277584368746,
          "title": "Sri Srinivas Swamy Temple",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "2-way-to-srinivas-school-of-architecture",
      "name": "Way to Srinivas School of Architecture",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.3718899712922585,
        "pitch": -0.08948463590868982,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.2480860845771957,
          "pitch": 0.3791644272840884,
          "rotation": 0,
          "target": "3-srinivas-school-of-architecture"
        },
        {
          "yaw": 2.058438651330409,
          "pitch": 0.41080615239634,
          "rotation": 18.84955592153877,
          "target": "70-pedestrian-paths-to-other-block"
        },
        {
          "yaw": 2.286620072109967,
          "pitch": 0.1566477568664073,
          "rotation": 7.0685834705770345,
          "target": "36-srinivas-college-of-pharmacy"
        },
        {
          "yaw": 1.9555726672523583,
          "pitch": 0.10779271124893519,
          "rotation": 5.497787143782138,
          "target": "74-mechanical-block--canteen"
        },
        {
          "yaw": 1.7873661133460148,
          "pitch": 0.13898398673933698,
          "rotation": 5.497787143782138,
          "target": "29-way-to-library-block-"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.6310999235042178,
          "pitch": -0.1395495384547072,
          "title": "Meditation Centre",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "3-srinivas-school-of-architecture",
      "name": "Srinivas School of Architecture",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.5018058618781787,
        "pitch": -0.14559319714295604,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.9805361040654894,
          "pitch": 0.3396774058731964,
          "rotation": 0,
          "target": "4-srinivas-school-of-architecture-entrance"
        },
        {
          "yaw": -2.0514896243338683,
          "pitch": 0.4646189128248128,
          "rotation": 0,
          "target": "2-way-to-srinivas-school-of-architecture"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-srinivas-school-of-architecture-entrance",
      "name": "Srinivas School of Architecture Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.0580699283333637,
        "pitch": -0.09261176608674404,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.9982292788079015,
          "pitch": 0.28539547399490317,
          "rotation": 0,
          "target": "6-architecture-block--iv"
        },
        {
          "yaw": 0.9253869105716248,
          "pitch": 0.12380574359506014,
          "rotation": 0,
          "target": "5-way-to-sewage-treatement-plant"
        },
        {
          "yaw": -2.798379523378454,
          "pitch": 0.37343472690971957,
          "rotation": 0,
          "target": "3-srinivas-school-of-architecture"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-way-to-sewage-treatement-plant",
      "name": "Way to Sewage Treatement Plant",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.6906272172859707,
        "pitch": -0.15603522530894942,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.6027464296188842,
          "pitch": 0.28769792457931587,
          "rotation": 0,
          "target": "4-srinivas-school-of-architecture-entrance"
        },
        {
          "yaw": 0.8562982975667293,
          "pitch": 0.20274059250144383,
          "rotation": 0,
          "target": "2-way-to-srinivas-school-of-architecture"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.1472948858550467,
          "pitch": 0.02763850143517743,
          "title": "Way To Sewage Treatment Plant&nbsp;",
          "text": "<div>100 Meters Away</div>"
        }
      ]
    },
    {
      "id": "6-architecture-block--iv",
      "name": "Architecture Block -IV",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.8263623958369095,
        "pitch": -0.04469679830440931,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.8350479922612308,
          "pitch": 0.3464354821062816,
          "rotation": 0,
          "target": "7-architecture-block"
        },
        {
          "yaw": 1.411434201587852,
          "pitch": 0.6884914958107249,
          "rotation": 0,
          "target": "4-srinivas-school-of-architecture-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-architecture-block",
      "name": "Architecture Block",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.3535764262442136,
        "pitch": -0.3198217420500562,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.9689530146363197,
          "pitch": 0.21891765757347414,
          "rotation": 0.7853981633974483,
          "target": "14-cadcam-lab"
        },
        {
          "yaw": 2.520333191011014,
          "pitch": 0.22986652609295888,
          "rotation": 0,
          "target": "10-arch-block--way-to-exhibition"
        },
        {
          "yaw": 1.7461700296228297,
          "pitch": 0.173283328031971,
          "rotation": 10.995574287564278,
          "target": "8-srinivas-school-of-architecture-staff-room--1"
        },
        {
          "yaw": -0.8815989888638285,
          "pitch": 0.40999497934190465,
          "rotation": 0,
          "target": "6-architecture-block--iv"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-srinivas-school-of-architecture-staff-room--1",
      "name": "Srinivas School of Architecture-Staff Room -1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.0523736797759504,
        "pitch": -0.02990614064077235,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.8383892008487912,
          "pitch": 0.42398273776892204,
          "rotation": 0,
          "target": "9-architecture-staff-room-inside--i"
        },
        {
          "yaw": -2.5664289932477224,
          "pitch": 0.18033237650572076,
          "rotation": 0,
          "target": "14-cadcam-lab"
        },
        {
          "yaw": -2.1825018526399624,
          "pitch": 0.29384728191169174,
          "rotation": 1.5707963267948966,
          "target": "7-architecture-block"
        },
        {
          "yaw": -2.9277759232114597,
          "pitch": 0.31635167826162913,
          "rotation": 4.71238898038469,
          "target": "12-arch-block--ground-floor-studio-path"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-architecture-staff-room-inside--i",
      "name": "Architecture Staff Room Inside -I",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.0336310495810892,
        "pitch": 0.002519356528708272,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.1218756598313924,
          "pitch": 0.4171638103410533,
          "rotation": 0,
          "target": "8-srinivas-school-of-architecture-staff-room--1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-arch-block--way-to-exhibition",
      "name": "Arch Block -Way to Exhibition",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.2565947831062303,
        "pitch": 0.022759370862146966,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.8378935889363373,
          "pitch": 0.40603018397133184,
          "rotation": 0,
          "target": "7-architecture-block"
        },
        {
          "yaw": 2.141648274634388,
          "pitch": 0.35334954842442556,
          "rotation": 0,
          "target": "11-arch-block---libraryexhibition"
        },
        {
          "yaw": -1.027941239751275,
          "pitch": 0.20112955396875165,
          "rotation": 4.71238898038469,
          "target": "16-arch-block--way-to-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-arch-block---libraryexhibition",
      "name": "Arch Block - Library,Exhibition",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.5052064087384265,
        "pitch": 0.020747628852502586,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.887663591322424,
          "pitch": 0.5504958834301448,
          "rotation": 0.7853981633974483,
          "target": "10-arch-block--way-to-exhibition"
        },
        {
          "yaw": 0.4394242431431632,
          "pitch": 0.4458462365458047,
          "rotation": 0,
          "target": "12-arch-block--ground-floor-studio-path"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.7716473713746907,
          "pitch": 0.027797694542496032,
          "title": "Dean's Of ArchitrctureOffice&nbsp;",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "12-arch-block--ground-floor-studio-path",
      "name": "Arch Block -Ground Floor Studio Path",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.9149693253700981,
        "pitch": 0.07154355404098922,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.5546284360319715,
          "pitch": 0.4751871486653485,
          "rotation": 0,
          "target": "13-arch-block---studio-inside"
        },
        {
          "yaw": 0.7498856881858664,
          "pitch": 0.2851556136508151,
          "rotation": 0,
          "target": "8-srinivas-school-of-architecture-staff-room--1"
        },
        {
          "yaw": -0.6305722408370436,
          "pitch": 0.5563780243263015,
          "rotation": 0,
          "target": "11-arch-block---libraryexhibition"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-arch-block---studio-inside",
      "name": "Arch Block - Studio Inside",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.852473957403511,
        "pitch": 0.04803488179413584,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.3346480837186352,
          "pitch": 0.3081760848210884,
          "rotation": 0,
          "target": "12-arch-block--ground-floor-studio-path"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-cadcam-lab",
      "name": "CAD(CAM) Lab",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.1672441711855157,
        "pitch": 0.010956130474138348,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.7820237194875403,
          "pitch": 0.4911491913230641,
          "rotation": 0,
          "target": "15-cadcamlab-inside"
        },
        {
          "yaw": -0.884594519655316,
          "pitch": 0.09727165212642319,
          "rotation": 0,
          "target": "16-arch-block--way-to-first-floor"
        },
        {
          "yaw": 2.3112647819107863,
          "pitch": 0.2327230899854058,
          "rotation": 0,
          "target": "8-srinivas-school-of-architecture-staff-room--1"
        },
        {
          "yaw": 1.8290113731605615,
          "pitch": 0.46802906026027813,
          "rotation": 4.71238898038469,
          "target": "6-architecture-block--iv"
        },
        {
          "yaw": 2.8894374419050086,
          "pitch": 0.48496202787274356,
          "rotation": 1.5707963267948966,
          "target": "10-arch-block--way-to-exhibition"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-cadcamlab-inside",
      "name": "CAD(CAM)Lab Inside",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.5647440506652348,
        "pitch": 0.14388323456184615,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.8534009908432587,
          "pitch": 0.25351002732367434,
          "rotation": 0.7853981633974483,
          "target": "14-cadcam-lab"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-arch-block--way-to-first-floor",
      "name": "Arch Block -Way To First Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.7672601486933672,
        "pitch": 0.20844120698921387,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.3489141606189996,
          "pitch": 0.6690667227483367,
          "rotation": 0,
          "target": "14-cadcam-lab"
        },
        {
          "yaw": -3.0821971741903056,
          "pitch": 0.20690138932026514,
          "rotation": 0,
          "target": "18-arch-block-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-arch-block--first-floor-view",
      "name": "Arch Block -First Floor View",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.82907488088291,
        "pitch": -0.025223014956408107,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.9207633120414052,
          "pitch": 0.267792777953634,
          "rotation": 0,
          "target": "18-arch-block-first-floor"
        },
        {
          "yaw": -1.2835103451584473,
          "pitch": 0.24117145038968957,
          "rotation": 0,
          "target": "19-arch-block-staff-room-2"
        },
        {
          "yaw": -0.9504384940547634,
          "pitch": 0.3469020942310497,
          "rotation": 1.5707963267948966,
          "target": "20-arch-block---way-to-first-floor--studios"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-arch-block-first-floor",
      "name": "Arch Block-First Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.256696513418202,
        "pitch": 0.10119734112289969,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.685280621133451,
          "pitch": 0.3972350759750807,
          "rotation": 0,
          "target": "16-arch-block--way-to-first-floor"
        },
        {
          "yaw": 1.2114621405620714,
          "pitch": 0.43627713553226677,
          "rotation": 0,
          "target": "17-arch-block--first-floor-view"
        },
        {
          "yaw": -2.142130792256715,
          "pitch": 0.19061902490835259,
          "rotation": 0,
          "target": "24-arch-block----way-to-second-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-arch-block-staff-room-2",
      "name": "Arch BLock-Staff Room 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.0243029251930373,
        "pitch": -0.00422547735749923,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.741056000279862,
          "pitch": 0.22077956584148417,
          "rotation": 0,
          "target": "17-arch-block--first-floor-view"
        },
        {
          "yaw": 2.5271476416695053,
          "pitch": 0.349048852116125,
          "rotation": 4.71238898038469,
          "target": "20-arch-block---way-to-first-floor--studios"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-arch-block---way-to-first-floor--studios",
      "name": "Arch Block - Way to First Floor  Studios",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.022862545790396,
        "pitch": -0.034688769700109034,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.0228624307160992,
          "pitch": 0.36648331637648646,
          "rotation": 0,
          "target": "21-arch-block-first-floor-studios-path"
        },
        {
          "yaw": 2.0877738845596694,
          "pitch": 0.4134996764905434,
          "rotation": 0,
          "target": "17-arch-block--first-floor-view"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "21-arch-block-first-floor-studios-path",
      "name": "Arch Block First Floor Studios Path",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.4604308552594238,
        "pitch": 0.08591450494933106,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.2593197360755308,
          "pitch": 0.3252292021316485,
          "rotation": 5.497787143782138,
          "target": "17-arch-block--first-floor-view"
        },
        {
          "yaw": 2.6419607446621693,
          "pitch": 0.39226360980529584,
          "rotation": 0.7853981633974483,
          "target": "17-arch-block--first-floor-view"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "22-arch-block--carpentry-workshop-department-of-mathematics",
      "name": "Arch Block -Carpentry WorkShop, Department of Mathematics",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.1514390913606967,
        "pitch": -0.020479406460237826,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.5854670313155506,
          "pitch": 0.46032729410504913,
          "rotation": 0,
          "target": "23-arch-block--material-labdepartmet-of-mathematics"
        },
        {
          "yaw": -0.5856787142785116,
          "pitch": 0.5881001220097399,
          "rotation": 0,
          "target": "28-department-of-mathematics"
        },
        {
          "yaw": 0.9898265945488056,
          "pitch": 0.40293484168158855,
          "rotation": 0,
          "target": "25-arch-block--second-floor-studios"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "23-arch-block--material-labdepartmet-of-mathematics",
      "name": "Arch Block -Material Lab,Departmet of Mathematics",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.0832590141574228,
        "pitch": 0.0821690895859053,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.5098435911130892,
          "pitch": 0.6100136977120059,
          "rotation": 0,
          "target": "26-arch-block--second-floor"
        },
        {
          "yaw": -2.664683859742782,
          "pitch": 0.624408053509633,
          "rotation": 0,
          "target": "22-arch-block--carpentry-workshop-department-of-mathematics"
        },
        {
          "yaw": -1.072592333558429,
          "pitch": 0.4922260294577576,
          "rotation": 0,
          "target": "25-arch-block--second-floor-studios"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "24-arch-block----way-to-second-floor",
      "name": "Arch Block -  Way To Second Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.9286336464715284,
        "pitch": 0.1991344070352028,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.2348901815830864,
          "pitch": 0.731361656311142,
          "rotation": 0,
          "target": "18-arch-block-first-floor"
        },
        {
          "yaw": 0.45334282293022454,
          "pitch": 0.2621817189201039,
          "rotation": 0,
          "target": "26-arch-block--second-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "25-arch-block--second-floor-studios",
      "name": "Arch Block -Second Floor Studios",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.361998803046127,
        "pitch": -0.0007070039820700202,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.667084819948844,
          "pitch": 0.4041165327832452,
          "rotation": 5.497787143782138,
          "target": "22-arch-block--carpentry-workshop-department-of-mathematics"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "26-arch-block--second-floor",
      "name": "Arch Block -Second Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.8783991448402908,
        "pitch": 0.01225649480337232,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.8506303183249395,
          "pitch": 0.44824710078165,
          "rotation": 0,
          "target": "23-arch-block--material-labdepartmet-of-mathematics"
        },
        {
          "yaw": -1.085180170924584,
          "pitch": 0.3586164637895415,
          "rotation": 0,
          "target": "24-arch-block----way-to-second-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "27-department-of-mathematics-hod-and-faculty-cabin",
      "name": "Department Of Mathematics HOD and Faculty Cabin",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.9984162026843357,
        "pitch": 0.11187214232078979,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.1757228543230092,
          "pitch": 0.448496398647773,
          "rotation": 0,
          "target": "28-department-of-mathematics"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "28-department-of-mathematics",
      "name": "Department Of Mathematics",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.1848307040281334,
        "pitch": -0.047899828399899036,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.9780618825726037,
          "pitch": 0.35364591570408876,
          "rotation": 0,
          "target": "27-department-of-mathematics-hod-and-faculty-cabin"
        },
        {
          "yaw": -2.493205682065991,
          "pitch": 0.6414998702952914,
          "rotation": 0,
          "target": "22-arch-block--carpentry-workshop-department-of-mathematics"
        },
        {
          "yaw": -2.7627693081643176,
          "pitch": 0.31347696826483684,
          "rotation": 4.71238898038469,
          "target": "25-arch-block--second-floor-studios"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "29-way-to-library-block-",
      "name": "Way To Library Block .",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.3515464348482702,
        "pitch": -0.0831259598979468,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.0756325821981942,
          "pitch": 0.3206458933069687,
          "rotation": 0,
          "target": "70-pedestrian-paths-to-other-block"
        },
        {
          "yaw": -2.082233823816088,
          "pitch": 0.2169110330045001,
          "rotation": 0,
          "target": "30-way-to-library-block-"
        },
        {
          "yaw": -0.573969595530043,
          "pitch": 0.11048600419866084,
          "rotation": 12.566370614359176,
          "target": "61-mechanical-workshop"
        },
        {
          "yaw": -0.4159556743842572,
          "pitch": 0.09360809333007758,
          "rotation": 0.7853981633974483,
          "target": "102-mechanical-block-sports-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "30-way-to-library-block-",
      "name": "Way To Library Block ..",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.576523226668603,
        "pitch": 0.003933318250789242,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.3871219457166806,
          "pitch": 0.2908163680056912,
          "rotation": 0,
          "target": "31-library-block-main-entrance"
        },
        {
          "yaw": -0.6494464535912137,
          "pitch": 0.3238369793655984,
          "rotation": 0,
          "target": "29-way-to-library-block-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "31-library-block-main-entrance",
      "name": "Library Block Main Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.5433842174096855,
        "pitch": -0.19992607677219887,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.24863140726775868,
          "pitch": 0.27661588040691854,
          "rotation": 0,
          "target": "30-way-to-library-block-"
        },
        {
          "yaw": 2.476200962587191,
          "pitch": 0.2618010471604073,
          "rotation": 0,
          "target": "32-library-block--entrance"
        },
        {
          "yaw": -2.9170718244538403,
          "pitch": 0.1272296501959289,
          "rotation": 13.351768777756625,
          "target": "60-way-to-automobile-worksshop"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "32-library-block--entrance",
      "name": "Library Block -Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.6238263011265452,
        "pitch": -0.007976037102649158,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.682136776952622,
          "pitch": 0.32801576052155923,
          "rotation": 0,
          "target": "31-library-block-main-entrance"
        },
        {
          "yaw": -0.7205898284547345,
          "pitch": 0.1747088130406329,
          "rotation": 0,
          "target": "34-libraray-block--centre-view"
        },
        {
          "yaw": -1.118600838582033,
          "pitch": 0.16759031207425856,
          "rotation": 10.995574287564278,
          "target": "36-library-block-way-to-library"
        },
        {
          "yaw": -0.1413931024261359,
          "pitch": 0.16572230982981573,
          "rotation": 1.5707963267948966,
          "target": "33-libraray-block---ground-floor-pathway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "33-libraray-block---ground-floor-pathway",
      "name": "Libraray Block - Ground Floor PathWay",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.7546530397150732,
        "pitch": 0.07229312742222405,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.4944392667683903,
          "pitch": 0.6008621779293541,
          "rotation": 0,
          "target": "36-library-block-way-to-library"
        },
        {
          "yaw": -0.038312979783011514,
          "pitch": 0.6745625348152888,
          "rotation": 0,
          "target": "32-library-block--entrance"
        },
        {
          "yaw": -1.6644949048450677,
          "pitch": 0.49418458222332085,
          "rotation": 0,
          "target": "43-libraray-block--aerodynamics-labaircraft-propulsion-labaircraft-structures-lab"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "34-libraray-block--centre-view",
      "name": "Libraray Block -Centre View",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.5712639298662143,
        "pitch": -0.09399302778229846,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.657779799221105,
          "pitch": 0.1732134272113548,
          "rotation": 0,
          "target": "36-library-block-way-to-library"
        },
        {
          "yaw": 1.4700105514794926,
          "pitch": 0.16468646878672466,
          "rotation": 0,
          "target": "35-library-block-innovation-cell"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "35-library-block-innovation-cell",
      "name": "Library Block-Innovation Cell",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -3.0730948352286838,
        "pitch": 0.1360175442406728,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.0971043728970624,
          "pitch": 0.30695137685287577,
          "rotation": 0,
          "target": "34-libraray-block--centre-view"
        },
        {
          "yaw": -0.7590801674893033,
          "pitch": 0.3526219564369981,
          "rotation": 0,
          "target": "50-library-block-research-and-development-cell"
        },
        {
          "yaw": 2.5824637093740384,
          "pitch": 0.47718999052823463,
          "rotation": 0,
          "target": "52-library-block-edp-cell"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "36-library-block-way-to-library",
      "name": "Library Block-Way to Library",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.4541417951617852,
        "pitch": -0.007509062115133247,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.1666519282483137,
          "pitch": 0.6402697731114557,
          "rotation": 0,
          "target": "32-library-block--entrance"
        },
        {
          "yaw": 0.4394707845331336,
          "pitch": 0.4684117492619517,
          "rotation": 0,
          "target": "37-library-block-library-entry"
        },
        {
          "yaw": -2.5763645025884685,
          "pitch": 0.5612335218533282,
          "rotation": 0,
          "target": "33-libraray-block---ground-floor-pathway"
        },
        {
          "yaw": 2.164960165791248,
          "pitch": 0.4673450857199519,
          "rotation": 0,
          "target": "34-libraray-block--centre-view"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "37-library-block-library-entry",
      "name": "Library Block-Library Entry",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.1490305755829624,
        "pitch": 0.13471363882731247,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.960505115274655,
          "pitch": 0.45548068907127437,
          "rotation": 0,
          "target": "36-library-block-way-to-library"
        },
        {
          "yaw": 0.33271552996206566,
          "pitch": 0.3047569876203031,
          "rotation": 0,
          "target": "38-library-block-library-room-sections"
        },
        {
          "yaw": 0.9537648108108456,
          "pitch": 0.3508013550098674,
          "rotation": 1.5707963267948966,
          "target": "53-library-block--path-way-to-stairs-and-classrooms"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "38-library-block-library-room-sections",
      "name": "Library Block-Library Room Sections",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.9839738895172054,
        "pitch": 0.09761780749683346,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.154876887726659,
          "pitch": 0.5154457838780679,
          "rotation": 0,
          "target": "37-library-block-library-entry"
        },
        {
          "yaw": -1.9308854947672973,
          "pitch": 0.4661952508940441,
          "rotation": 5.497787143782138,
          "target": "39-library-block--digital-library"
        },
        {
          "yaw": -1.4288788985595176,
          "pitch": 0.31944776761031335,
          "rotation": 0,
          "target": "40-library-block----way-to-reference-section"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "39-library-block--digital-library",
      "name": "Library Block -Digital Library",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.772098067395003,
        "pitch": 0.14098307270034205,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.2703682076456495,
          "pitch": 0.35802393891940554,
          "rotation": 0,
          "target": "38-library-block-library-room-sections"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "40-library-block----way-to-reference-section",
      "name": "Library Block -  Way To Reference Section",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.363827125405149,
        "pitch": 0.12050256822869443,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.596686966898199,
          "pitch": 0.6371411154319588,
          "rotation": 0,
          "target": "38-library-block-library-room-sections"
        },
        {
          "yaw": 1.9314430543359098,
          "pitch": 0.20709305941425882,
          "rotation": 0,
          "target": "41-library-block--library-reference-section-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "41-library-block--library-reference-section-first-floor",
      "name": "Library Block -Library Reference Section First Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.5598206048206187,
        "pitch": 0.014767496735386132,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.8507463800080188,
          "pitch": 0.5631307700883443,
          "rotation": 0,
          "target": "40-library-block----way-to-reference-section"
        },
        {
          "yaw": -0.8861025925631623,
          "pitch": 0.46175529693681305,
          "rotation": 0,
          "target": "42-libraray-block--reference-section-inside--ii"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "42-libraray-block--reference-section-inside--ii",
      "name": "Libraray Block -Reference Section Inside -II",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.3417033970128927,
        "pitch": 0.07936035914303652,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.8069320044396164,
          "pitch": 0.22738011333071917,
          "rotation": 0,
          "target": "41-library-block--library-reference-section-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "43-libraray-block--aerodynamics-labaircraft-propulsion-labaircraft-structures-lab",
      "name": "Libraray Block -Aerodynamics Lab,Aircraft Propulsion Lab,Aircraft Structures Lab",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.3192557197322152,
        "pitch": -0.06633456677347738,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.9951988515866486,
          "pitch": 0.4248796019713055,
          "rotation": 0,
          "target": "44-libraray-block--aerodynamics-labaircraft-propulsion-labaircraft-structures-lab-inside"
        },
        {
          "yaw": 1.8908947694534053,
          "pitch": 0.42679504767040477,
          "rotation": 1.5707963267948966,
          "target": "33-libraray-block---ground-floor-pathway"
        },
        {
          "yaw": -0.477844110981831,
          "pitch": 0.28699388034528894,
          "rotation": 0,
          "target": "45-library-block---way-to-first-floor-through--ramp"
        },
        {
          "yaw": -2.088276772270941,
          "pitch": 0.47028621656392566,
          "rotation": 0,
          "target": "46-libraray-block---department-of-electrical--electronics-engineeringdc-machines-synchronous-machine-labtransformers-and-indunction-machine-laboratory"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "44-libraray-block--aerodynamics-labaircraft-propulsion-labaircraft-structures-lab-inside",
      "name": "Libraray Block -Aerodynamics Lab,Aircraft Propulsion Lab,Aircraft Structures Lab-Inside",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.9081510996834545,
        "pitch": 0.2647649110697188,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.3460669778334733,
          "pitch": 0.16991231679669383,
          "rotation": 1.5707963267948966,
          "target": "43-libraray-block--aerodynamics-labaircraft-propulsion-labaircraft-structures-lab"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "45-library-block---way-to-first-floor-through--ramp",
      "name": "Library Block - Way To First Floor Through  Ramp",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.3664894974550403,
        "pitch": 0.0781300034361152,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.0388565070645228,
          "pitch": 0.47647723800720954,
          "rotation": 0,
          "target": "43-libraray-block--aerodynamics-labaircraft-propulsion-labaircraft-structures-lab"
        },
        {
          "yaw": -1.6611183736872555,
          "pitch": 0.27537766214868675,
          "rotation": 0,
          "target": "49-library-block--first-floor-ramp"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "46-libraray-block---department-of-electrical--electronics-engineeringdc-machines-synchronous-machine-labtransformers-and-indunction-machine-laboratory",
      "name": "Libraray Block - Department Of Electrical & Electronics Engineering,DC Machines Synchronous Machine Lab,Transformers and Indunction Machine Laboratory",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.338783823727148,
        "pitch": -0.025864547285490147,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.2151724189963637,
          "pitch": 0.5663563427939575,
          "rotation": 0,
          "target": "47-libraray-block---dc-machines-synchronous-machine-labtransformers-and-indunction-machine-laboratory--inside"
        },
        {
          "yaw": -0.8670020232172639,
          "pitch": 0.5298529504041021,
          "rotation": 0,
          "target": "43-libraray-block--aerodynamics-labaircraft-propulsion-labaircraft-structures-lab"
        },
        {
          "yaw": 2.4620237582810116,
          "pitch": 0.482464726228665,
          "rotation": 0,
          "target": "48-library-block-analog-electronics-laboratorypower-electronics-laboratory"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "47-libraray-block---dc-machines-synchronous-machine-labtransformers-and-indunction-machine-laboratory--inside",
      "name": "Libraray Block - DC Machines Synchronous Machine Lab,Transformers and Indunction Machine Laboratory -Inside",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.48263696662293043,
        "pitch": 0.10498121357068158,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.8641566404027143,
          "pitch": 0.22763894285838582,
          "rotation": 0.7853981633974483,
          "target": "46-libraray-block---department-of-electrical--electronics-engineeringdc-machines-synchronous-machine-labtransformers-and-indunction-machine-laboratory"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "48-library-block-analog-electronics-laboratorypower-electronics-laboratory",
      "name": "Library Block-Analog Electronics Laboratory,Power Electronics Laboratory",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.434754350933173,
        "pitch": 0.08955251855832635,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.343093625103416,
          "pitch": 0.36026173214373713,
          "rotation": 0,
          "target": "46-libraray-block---department-of-electrical--electronics-engineeringdc-machines-synchronous-machine-labtransformers-and-indunction-machine-laboratory"
        },
        {
          "yaw": 0.9377745437317309,
          "pitch": 0.4475742153185358,
          "rotation": 0,
          "target": "50-library-block-research-and-development-cell"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "49-library-block--first-floor-ramp",
      "name": "Library Block- First Floor (Ramp)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.16740913233414645,
        "pitch": 0.07509062115139642,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.771076614774688,
          "pitch": 0.7245554720037894,
          "rotation": 0,
          "target": "45-library-block---way-to-first-floor-through--ramp"
        },
        {
          "yaw": 0.936558012429467,
          "pitch": 0.47776238830143924,
          "rotation": 0.7853981633974483,
          "target": "55-library-block-electrical--electronics-engineering-faculty-cabins"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "50-library-block-research-and-development-cell",
      "name": "Library Block-Research and Development Cell",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.1413531533897014,
        "pitch": 0.15854217855521924,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.51948075231277,
          "pitch": 0.44225091566176467,
          "rotation": 0,
          "target": "48-library-block-analog-electronics-laboratorypower-electronics-laboratory"
        },
        {
          "yaw": 2.219341647169311,
          "pitch": 0.4029573503992765,
          "rotation": 0,
          "target": "35-library-block-innovation-cell"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "51-library-block-control-system-laboratory",
      "name": "Library Block-Control System Laboratory",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.2675554161087241,
        "pitch": 0.07138750050412312,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.42423210479532614,
          "pitch": 0.46112757910879587,
          "rotation": 0,
          "target": "59-library-block-first-floor-through-stairs"
        },
        {
          "yaw": -2.136140922455624,
          "pitch": 0.566356217532265,
          "rotation": 0,
          "target": "56-library-block-first-floor---department-of-nano-technology"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "52-library-block-edp-cell",
      "name": "Library Block-EDP Cell",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.4542738526768737,
        "pitch": 0.07848757782254268,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.5690522519457737,
          "pitch": 0.6106163437236205,
          "rotation": 0,
          "target": "35-library-block-innovation-cell"
        },
        {
          "yaw": 2.7403061052137367,
          "pitch": 0.5046342891557121,
          "rotation": 0,
          "target": "57-library-block-stairs-way-to-first-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "53-library-block--path-way-to-stairs-and-classrooms",
      "name": "Library Block- Path Way (to Stairs and ClassRooms.)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.4695155746890753,
        "pitch": 0.021420912143844006,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.5229476950181366,
          "pitch": 0.39430732350198383,
          "rotation": 0,
          "target": "54-library-block--path-way-to-stairs-and-classrooms"
        },
        {
          "yaw": -0.5927773114250137,
          "pitch": 0.3316524302452315,
          "rotation": 0,
          "target": "37-library-block-library-entry"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "54-library-block--path-way-to-stairs-and-classrooms",
      "name": "Library Block- Path Way (to Stairs and ClassRooms)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.7005985035208226,
        "pitch": 0.11381750758062914,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.486628656249845,
          "pitch": 0.4561407586169395,
          "rotation": 0,
          "target": "57-library-block-stairs-way-to-first-floor"
        },
        {
          "yaw": -1.7076386769329446,
          "pitch": 0.3799477215072109,
          "rotation": 0,
          "target": "53-library-block--path-way-to-stairs-and-classrooms"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "55-library-block-electrical--electronics-engineering-faculty-cabins",
      "name": "Library Block-Electrical & Electronics Engineering Faculty Cabins",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.666206690419063,
        "pitch": -0.02342112231151461,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.1210015813389056,
          "pitch": 0.3530040599926494,
          "rotation": 0,
          "target": "56-library-block-first-floor---department-of-nano-technology"
        },
        {
          "yaw": -1.1166024255935412,
          "pitch": 0.48285539669703503,
          "rotation": 0,
          "target": "49-library-block--first-floor-ramp"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "56-library-block-first-floor---department-of-nano-technology",
      "name": "Library Block-First Floor - Department of Nano Technology",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.500639543583734,
        "pitch": -0.007533015108526442,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.983786895232324,
          "pitch": 0.38395812126313444,
          "rotation": 0,
          "target": "51-library-block-control-system-laboratory"
        },
        {
          "yaw": -1.1634170984880736,
          "pitch": 0.4858634790430596,
          "rotation": 0,
          "target": "55-library-block-electrical--electronics-engineering-faculty-cabins"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "57-library-block-stairs-way-to-first-floor",
      "name": "Library Block-Stairs Way to First Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.8204725652407312,
        "pitch": -0.04366287058885021,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.7317228617742497,
          "pitch": 0.44186059156862534,
          "rotation": 4.71238898038469,
          "target": "52-library-block-edp-cell"
        },
        {
          "yaw": -2.038820109769828,
          "pitch": 0.17520828892434892,
          "rotation": 0,
          "target": "58-library-block-way-to-first-floor-stairs"
        },
        {
          "yaw": 1.9973799008603734,
          "pitch": 0.4168026404127527,
          "rotation": 1.5707963267948966,
          "target": "54-library-block--path-way-to-stairs-and-classrooms"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "58-library-block-way-to-first-floor-stairs",
      "name": "Library Block-Way to First Floor Stairs",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.413242283057068,
        "pitch": 0.2548236562944588,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.905651906903561,
          "pitch": 0.6709464423601066,
          "rotation": 0,
          "target": "57-library-block-stairs-way-to-first-floor"
        },
        {
          "yaw": 2.060786216033044,
          "pitch": 0.2648569423351752,
          "rotation": 0,
          "target": "59-library-block-first-floor-through-stairs"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "59-library-block-first-floor-through-stairs",
      "name": "Library Block-First Floor (through Stairs)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.9503334804074601,
        "pitch": 0.06330983010866831,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.9360767876108511,
          "pitch": 0.294901068058266,
          "rotation": 0,
          "target": "58-library-block-way-to-first-floor-stairs"
        },
        {
          "yaw": 2.348963791592844,
          "pitch": 0.44456389688357234,
          "rotation": 0,
          "target": "51-library-block-control-system-laboratory"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "60-way-to-automobile-worksshop",
      "name": "Way to Automobile WorksShop",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.8352778539145582,
        "pitch": -0.02753322775552114,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.6424886833293115,
          "pitch": 0.1964653385824402,
          "rotation": 0,
          "target": "31-library-block-main-entrance"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.8794486570778091,
          "pitch": -0.02456358869505415,
          "title": "Automobile WorkShop",
          "text": "<div><br></div>"
        }
      ]
    },
    {
      "id": "61-mechanical-workshop",
      "name": "Mechanical Workshop",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.7108409557211068,
        "pitch": -0.23778696697944746,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 3.1380536984307765,
          "pitch": 0.1271867494550225,
          "rotation": 0.7853981633974483,
          "target": "29-way-to-library-block-"
        },
        {
          "yaw": 2.9557254145493435,
          "pitch": 0.12049323492049879,
          "rotation": 0,
          "target": "102-mechanical-block-sports-room"
        },
        {
          "yaw": -1.7341630951130167,
          "pitch": 0.29365014054885386,
          "rotation": 0,
          "target": "62-mechanical-workshop-entrance"
        },
        {
          "yaw": -0.26042295416323924,
          "pitch": 0.27947288005741555,
          "rotation": 0,
          "target": "71-way-to-boys-hostel"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "62-mechanical-workshop-entrance",
      "name": "Mechanical Workshop Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.1901912955053042,
        "pitch": 0.10238105118626528,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.952205791681461,
          "pitch": 0.3712473383157828,
          "rotation": 0,
          "target": "66-machine-shop"
        },
        {
          "yaw": -1.2339676849544023,
          "pitch": 0.6741464541643669,
          "rotation": 7.853981633974483,
          "target": "63-energy-combustion-lab"
        },
        {
          "yaw": 0.764157952234072,
          "pitch": 0.6234475873156278,
          "rotation": 0,
          "target": "61-mechanical-workshop"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.296591863360554,
          "pitch": -0.12170644606791647,
          "title": "First Floor",
          "text": "&nbsp;- Design Lab&nbsp;<div>&nbsp;- Heat &amp; Mass Transfer lab</div><div>&nbsp;- Mechanical Mesurment &amp; Metrology Lab</div><div>&nbsp;- Basic WorkShop&nbsp;</div>"
        }
      ]
    },
    {
      "id": "63-energy-combustion-lab",
      "name": "Energy Combustion Lab",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.621429845734596,
        "pitch": 0.08694713269916221,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.7863659827747576,
          "pitch": 0.3088491892576073,
          "rotation": 0,
          "target": "64-hydraulics-lab"
        },
        {
          "yaw": 1.3259179710484439,
          "pitch": 0.2241356701179491,
          "rotation": 0,
          "target": "62-mechanical-workshop-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "64-hydraulics-lab",
      "name": "Hydraulics Lab",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.911280350098128,
        "pitch": 0.22511581034742356,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.1005693820411615,
          "pitch": 0.372343205886251,
          "rotation": 6.283185307179586,
          "target": "63-energy-combustion-lab"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "65-machine-shop-inside",
      "name": "Machine Shop Inside",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.1455505101319687,
        "pitch": 0.13827437356975025,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.3584418503618316,
          "pitch": 0.18026368245438817,
          "rotation": 0,
          "target": "66-machine-shop"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "66-machine-shop",
      "name": "Machine Shop",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.7479982508547387,
        "pitch": 0.030036248460573844,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.3292512442481659,
          "pitch": 0.48287089984039966,
          "rotation": 5.497787143782138,
          "target": "65-machine-shop-inside"
        },
        {
          "yaw": 2.7327174410666863,
          "pitch": 0.41392235589431436,
          "rotation": 10.995574287564278,
          "target": "62-mechanical-workshop-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "67-boys-hostel-entrance",
      "name": "Boys Hostel Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.26767649232619917,
        "pitch": -0.10937619795197939,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.401586032350771,
          "pitch": 0.3133771920402282,
          "rotation": 0,
          "target": "71-way-to-boys-hostel"
        },
        {
          "yaw": -0.6119854619245935,
          "pitch": 0.17200613639979245,
          "rotation": 0,
          "target": "69-boys-hostel-main-gate"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "68-boys-hostel-ground-floor",
      "name": "Boys Hostel Ground Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.4502001024094078,
        "pitch": 0.13981894639882242,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.856334190409883,
          "pitch": 0.4147781789103142,
          "rotation": 0,
          "target": "70-boys-hostel-mess-hall"
        },
        {
          "yaw": -1.6354771595685929,
          "pitch": 0.40211918681366576,
          "rotation": 0,
          "target": "69-boys-hostel-main-gate"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "69-boys-hostel-main-gate",
      "name": "Boys Hostel Main Gate",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.0793874037284468,
        "pitch": -0.027747430712258492,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.7238683253241156,
          "pitch": 0.47287815527211485,
          "rotation": 0,
          "target": "67-boys-hostel-entrance"
        },
        {
          "yaw": -1.0881229706763662,
          "pitch": 0.3833553430748662,
          "rotation": 0,
          "target": "68-boys-hostel-ground-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "70-boys-hostel-mess-hall",
      "name": "Boys hostel Mess Hall",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.3856574926466578,
        "pitch": -0.0013541851510439074,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.7023730281205403,
          "pitch": 0.2562592555860377,
          "rotation": 0,
          "target": "68-boys-hostel-ground-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "71-way-to-boys-hostel",
      "name": "Way to Boys Hostel",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.4256646925357046,
        "pitch": -0.1679277108080548,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.5530612292759489,
          "pitch": 0.16485733841485306,
          "rotation": 0.7853981633974483,
          "target": "67-boys-hostel-entrance"
        },
        {
          "yaw": -2.353087694652052,
          "pitch": 0.14768501481621144,
          "rotation": 0,
          "target": "61-mechanical-workshop"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "74-mechanical-block--canteen",
      "name": "Mechanical Block -Canteen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.3016987452778643,
        "pitch": -0.41321760198946933,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.9512019425984368,
          "pitch": 0.4526554858067655,
          "rotation": 0,
          "target": "70-pedestrian-paths-to-other-block"
        },
        {
          "yaw": -1.2077775408287508,
          "pitch": 0.1919580289545575,
          "rotation": 0,
          "target": "75-mechanical-block--ground-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "75-mechanical-block--ground-floor",
      "name": "Mechanical Block -Ground Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.5970704001667606,
        "pitch": 0.10161810190558995,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.6072751558976215,
          "pitch": 0.32025389484994626,
          "rotation": 0,
          "target": "74-mechanical-block--canteen"
        },
        {
          "yaw": 2.1397245854254594,
          "pitch": 0.1576098888091213,
          "rotation": 0,
          "target": "77-mechanical-block-way-to-first-floor"
        },
        {
          "yaw": -2.457158563703551,
          "pitch": 0.36507487417736684,
          "rotation": 0,
          "target": "102-mechanical-block-sports-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "76-sports-room-inside",
      "name": "Sports Room Inside",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.3809700760993593,
        "pitch": 0.15341912667802937,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.27519823052935877,
          "pitch": 0.4576930352877806,
          "rotation": 0,
          "target": "102-mechanical-block-sports-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "77-mechanical-block-way-to-first-floor",
      "name": "Mechanical Block-Way to First Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.974165721612252,
        "pitch": 0.4658976287953589,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.8581571152053886,
          "pitch": 0.6515139983508735,
          "rotation": 0,
          "target": "75-mechanical-block--ground-floor"
        },
        {
          "yaw": 2.71165888944215,
          "pitch": 0.36880660298487555,
          "rotation": 0,
          "target": "78-mechanical-block-first-floor-department-of-mechanical-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "78-mechanical-block-first-floor-department-of-mechanical-engineering",
      "name": "Mechanical Block-First Floor Department Of Mechanical Engineering",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.9245677267405696,
        "pitch": 0.2216650146284156,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.3874964939648464,
          "pitch": 0.6160613409338733,
          "rotation": 0,
          "target": "77-mechanical-block-way-to-first-floor"
        },
        {
          "yaw": 2.795082796639858,
          "pitch": 0.4313145030472967,
          "rotation": 0,
          "target": "79-mechanical-block-cad-cam-lab"
        },
        {
          "yaw": -0.5687887654047081,
          "pitch": 0.606623737654381,
          "rotation": 0,
          "target": "80-mechanical-block-ipc-cell"
        },
        {
          "yaw": 0.9432031884596093,
          "pitch": 0.24685326399110963,
          "rotation": 0,
          "target": "82-mechanical-block-way-to-second-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "79-mechanical-block-cad-cam-lab",
      "name": "Mechanical Block-CAD CAM Lab",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.617100980419231,
        "pitch": 0.06472096394477767,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.6483225978312834,
          "pitch": 0.32560868319741765,
          "rotation": 0,
          "target": "78-mechanical-block-first-floor-department-of-mechanical-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "80-mechanical-block-ipc-cell",
      "name": "Mechanical Block-IPC Cell",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -1.7771579801891946,
        "pitch": 0.08307033132687636,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.9530323821042934,
          "pitch": 0.6645420187293691,
          "rotation": 0,
          "target": "78-mechanical-block-first-floor-department-of-mechanical-engineering"
        },
        {
          "yaw": 2.234701571732873,
          "pitch": 0.4885863622715174,
          "rotation": 0,
          "target": "81-mechanical-block--department-of-mechanical--hod-and-faculty-cabins"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "81-mechanical-block--department-of-mechanical--hod-and-faculty-cabins",
      "name": "Mechanical Block- Department of Mechanical  HOD and Faculty Cabins",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.771415830354357,
        "pitch": 0.020136947005273242,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -0.9407339217849255,
          "pitch": 0.46462499599300955,
          "rotation": 0,
          "target": "80-mechanical-block-ipc-cell"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "82-mechanical-block-way-to-second-floor",
      "name": "Mechanical Block-Way To Second Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.269691291113933,
        "pitch": 0.3899348684076802,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.8408764089052525,
          "pitch": 0.5717851883291498,
          "rotation": 0,
          "target": "78-mechanical-block-first-floor-department-of-mechanical-engineering"
        },
        {
          "yaw": -2.5319345939239124,
          "pitch": 0.3577577142257766,
          "rotation": 0,
          "target": "83-mechanical-block--second-floor--department-of-marine-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "83-mechanical-block--second-floor--department-of-marine-engineering",
      "name": "Mechanical Block- Second Floor -Department Of Marine Engineering",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.7866204506811876,
        "pitch": 0.15003954384567741,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.155576047760995,
          "pitch": 0.5420878577217394,
          "rotation": 0,
          "target": "88-mechanical-block-second-floor--way-to-marine-faculty-cabin"
        },
        {
          "yaw": -2.027236873771466,
          "pitch": 0.6474010884520816,
          "rotation": 0,
          "target": "84-mechanical-block-second-floor-way-to--faculty--cabins"
        },
        {
          "yaw": 2.941428479563328,
          "pitch": 0.5445527736005271,
          "rotation": 0,
          "target": "82-mechanical-block-way-to-second-floor"
        },
        {
          "yaw": 2.3598940082569975,
          "pitch": 0.33661877852478916,
          "rotation": 0,
          "target": "90-mechanical-block-way-to-third-floor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "84-mechanical-block-second-floor-way-to--faculty--cabins",
      "name": "Mechanical Block-Second Floor Way To  Faculty  Cabins",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.208182524119911,
        "pitch": 0.23301511654159057,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.6093491058235534,
          "pitch": 0.4861080858003497,
          "rotation": 0,
          "target": "86-mechanical-block-second-floor-faculty-cabins---i"
        },
        {
          "yaw": -3.104798075555429,
          "pitch": 0.5060379131594317,
          "rotation": 0,
          "target": "83-mechanical-block--second-floor--department-of-marine-engineering"
        },
        {
          "yaw": 0.011345351170790607,
          "pitch": 0.46385373464187296,
          "rotation": 0,
          "target": "85-mechanical-block-marine-engineering-activity-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "85-mechanical-block-marine-engineering-activity-room",
      "name": "Mechanical Block-Marine Engineering Activity Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.2556643783062,
        "pitch": 0.0356199100333594,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.33292586085959286,
          "pitch": 0.4359685434804099,
          "rotation": 0,
          "target": "84-mechanical-block-second-floor-way-to--faculty--cabins"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "86-mechanical-block-second-floor-faculty-cabins---i",
      "name": "Mechanical Block-Second Floor Faculty Cabins - I",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.6984733524935205,
        "pitch": 0.12932273642741343,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.70975233676881,
          "pitch": 0.567609419305569,
          "rotation": 0,
          "target": "84-mechanical-block-second-floor-way-to--faculty--cabins"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "87-mechanical-block--second-floor-faculty-cabins--ii",
      "name": "Mechanical Block- second Floor Faculty Cabins -II",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.62909190505378,
        "pitch": 0.06607728058300744,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.7051336748444808,
          "pitch": 0.42390056288998323,
          "rotation": 0,
          "target": "88-mechanical-block-second-floor--way-to-marine-faculty-cabin"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "88-mechanical-block-second-floor--way-to-marine-faculty-cabin",
      "name": "Mechanical Block-Second Floor -Way to Marine Faculty cabin",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 3.0129666152470698,
        "pitch": 0.02682209398075841,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.7000976617142634,
          "pitch": 0.5177463295940541,
          "rotation": 0,
          "target": "87-mechanical-block--second-floor-faculty-cabins--ii"
        },
        {
          "yaw": -0.7986153473414674,
          "pitch": 0.5862264200929808,
          "rotation": 0,
          "target": "83-mechanical-block--second-floor--department-of-marine-engineering"
        },
        {
          "yaw": 2.380894328816451,
          "pitch": 0.40905687165507487,
          "rotation": 0,
          "target": "89-mechanical-block-department-of-marine-engineering-hod-and-faculty-cabin"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "89-mechanical-block-department-of-marine-engineering-hod-and-faculty-cabin",
      "name": "Mechanical Block-Department Of Marine Engineering HOD and Faculty Cabin",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.1651029869297105,
        "pitch": 0.04496463292052155,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.0548880730242427,
          "pitch": 0.43553149718512785,
          "rotation": 0,
          "target": "88-mechanical-block-second-floor--way-to-marine-faculty-cabin"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "90-mechanical-block-way-to-third-floor",
      "name": "Mechanical Block-Way to Third Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.5041175156158815,
        "pitch": 0.4180495095242094,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.9281296070439229,
          "pitch": 0.6404744309168837,
          "rotation": 0,
          "target": "83-mechanical-block--second-floor--department-of-marine-engineering"
        },
        {
          "yaw": 0.16504432414440018,
          "pitch": 0.34595225356824244,
          "rotation": 0,
          "target": "91-mechanical-block-third-floor-department-of-aeronautical-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "91-mechanical-block-third-floor-department-of-aeronautical-engineering",
      "name": "Mechanical Block-Third Floor-Department Of Aeronautical Engineering",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.080707682822382,
        "pitch": 0.1964230844898811,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.9425214325294506,
          "pitch": 0.5794191753089848,
          "rotation": 0,
          "target": "90-mechanical-block-way-to-third-floor"
        },
        {
          "yaw": 1.432870733590617,
          "pitch": 0.15967242481771393,
          "rotation": 0.7853981633974483,
          "target": "101-mechanical-block-way-to-fourth-floor"
        },
        {
          "yaw": 0.002283163760409934,
          "pitch": 0.3941507543689582,
          "rotation": 0,
          "target": "93-mechanical-block-aeronautical-engineering-hod-and-faculty-cabin--saosc"
        },
        {
          "yaw": -3.048009798070602,
          "pitch": 0.5316848219570911,
          "rotation": 0,
          "target": "92-mechanical-block-aeronautical-engineering-class-rooms"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "92-mechanical-block-aeronautical-engineering-class-rooms",
      "name": "Mechanical Block-Aeronautical Engineering Class Rooms",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.8600711324423251,
        "pitch": 0.17546208050921308,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.6269676530685917,
          "pitch": 0.5825028248764283,
          "rotation": 0,
          "target": "91-mechanical-block-third-floor-department-of-aeronautical-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "93-mechanical-block-aeronautical-engineering-hod-and-faculty-cabin--saosc",
      "name": "Mechanical Block-Aeronautical Engineering-HOD and Faculty Cabin , SAOSC",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -3.0618536960701235,
        "pitch": -0.007270297898315903,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.7536507472920224,
          "pitch": 0.5567528296001054,
          "rotation": 0,
          "target": "91-mechanical-block-third-floor-department-of-aeronautical-engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "94-mechanical-block--department-of-automobile-engineering--faculty-cabin",
      "name": "Mechanical Block- Department Of Automobile Engineering  Faculty Cabin",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.556612360277363,
          "pitch": 0.5610006999930768,
          "rotation": 0,
          "target": "96-mechanical-block--department-of-automobile--engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "95-mechanical-block--department-of-automobile--engineering-hod",
      "name": "Mechanical Block- Department Of Automobile  Engineering-HOD",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.32874996367981346,
        "pitch": 0.22065750693700714,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.779855139325381,
          "pitch": 0.48981668465299677,
          "rotation": 0,
          "target": "97-mechanical-block-automobile-engineering-class-rooms"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "96-mechanical-block--department-of-automobile--engineering",
      "name": "Mechanical Block- Department Of Automobile  Engineering",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.0650388174821135,
        "pitch": 0.15330856754174782,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.335064425810355,
          "pitch": 0.6138644985543049,
          "rotation": 0,
          "target": "100-mechanical-block-way-to-fifth-floor"
        },
        {
          "yaw": 1.618473684689521,
          "pitch": 0.5346348679357789,
          "rotation": 0,
          "target": "97-mechanical-block-automobile-engineering-class-rooms"
        },
        {
          "yaw": -1.5134464309551667,
          "pitch": 0.5356313501321992,
          "rotation": 0,
          "target": "94-mechanical-block--department-of-automobile-engineering--faculty-cabin"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "97-mechanical-block-automobile-engineering-class-rooms",
      "name": "Mechanical Block-Automobile Engineering Class Rooms",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.7654552402467125,
        "pitch": 0.21728762708678495,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.0735676750491834,
          "pitch": 0.5765777900831992,
          "rotation": 0,
          "target": "96-mechanical-block--department-of-automobile--engineering"
        },
        {
          "yaw": 0.9909483503442136,
          "pitch": 0.6564593214168291,
          "rotation": 0,
          "target": "95-mechanical-block--department-of-automobile--engineering-hod"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "98-mechanical-block-department-of-mca-hod-and-faculty-cabin",
      "name": "Mechanical Block-Department Of MCA-HOD and Faculty Cabin",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.929621578514734,
        "pitch": 0.18355424640855134,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.6236926453705056,
          "pitch": 0.4834391519362171,
          "rotation": 0,
          "target": "99-mechanical-block-fourth-floor--department-of-mca"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "99-mechanical-block-fourth-floor--department-of-mca",
      "name": "Mechanical Block-Fourth Floor -Department Of MCA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.097941325271437,
        "pitch": 0.3080626584883692,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -3.128212822680654,
          "pitch": 0.5187593602797467,
          "rotation": 0,
          "target": "101-mechanical-block-way-to-fourth-floor"
        },
        {
          "yaw": 2.7313125955785598,
          "pitch": 0.18066403782197327,
          "rotation": 0,
          "target": "100-mechanical-block-way-to-fifth-floor"
        },
        {
          "yaw": 1.2456649278331469,
          "pitch": 0.412573126273454,
          "rotation": 0,
          "target": "98-mechanical-block-department-of-mca-hod-and-faculty-cabin"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.9574159143958934,
          "pitch": -0.05784627957955024,
          "title": "MCA Class Rooms",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "100-mechanical-block-way-to-fifth-floor",
      "name": "Mechanical Block-Way To Fifth Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.19412335557894167,
        "pitch": 0.42301049915294087,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.5627853491109391,
          "pitch": 0.6537967193024041,
          "rotation": 0,
          "target": "99-mechanical-block-fourth-floor--department-of-mca"
        },
        {
          "yaw": -0.1601737560057046,
          "pitch": 0.3349534293663652,
          "rotation": 0,
          "target": "96-mechanical-block--department-of-automobile--engineering"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "101-mechanical-block-way-to-fourth-floor",
      "name": "Mechanical Block-Way to Fourth Floor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.010579226962591,
        "pitch": 0.4062715481879202,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.4865751517843258,
          "pitch": 0.5464942024415027,
          "rotation": 0,
          "target": "91-mechanical-block-third-floor-department-of-aeronautical-engineering"
        },
        {
          "yaw": -2.25981204855273,
          "pitch": 0.26358863720811954,
          "rotation": 0,
          "target": "99-mechanical-block-fourth-floor--department-of-mca"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "102-mechanical-block-sports-room",
      "name": "Mechanical Block-Sports Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.7979437602385993,
          "pitch": 0.4122476651601197,
          "rotation": 0,
          "target": "75-mechanical-block--ground-floor"
        },
        {
          "yaw": -0.7076950374431785,
          "pitch": 0.6607092413560665,
          "rotation": 0,
          "target": "76-sports-room-inside"
        },
        {
          "yaw": -2.304278662307299,
          "pitch": 0.30842321055854427,
          "rotation": 0,
          "target": "61-mechanical-workshop"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "NAVSRI Continuous Campus Tour",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
