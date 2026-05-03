/**
 * 医保政策数据
 * 来源：各地医保局公开资料（2025年）
 * 结构：省份 -> 地市 -> 保险类型 -> 待遇详情
 */
const POLICY_DATA = {
  beijing: {
    name: '北京市',
    cities: {
      beijing: {
        name: '北京市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊（急）诊待遇',
            deductible: '年度起付线：在职1800元，退休1300元',
            cap: '2万元以下部分有封顶，2万元以上不封顶',
            details: [
              {
                category: '2万元以下',
                desc: '社区定点医院报销90%；其它定点医院报销70%',
                rate_active: '70%~90%',
                rate_retired: '70%~90%'
              },
              {
                category: '2万元以上',
                desc: '在职职工报销60%，退休人员报销60%，上不封顶',
                rate_active: '60%（不封顶）',
                rate_retired: '60%（不封顶）'
              }
            ],
            note: '退休人员门诊起付线降为1300元，其他报销比例与在职相同。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '首次住院1300元，第二次及以后每次650元',
            cap: '基本医保统筹基金最高支付50万元',
            details: [
              { range: '1300元～3万元', level1: '90%', level2: '87%', level3: '85%' },
              { range: '3万元～4万元', level1: '95%', level2: '92%', level3: '90%' },
              { range: '4万元～10万元', level1: '97%', level2: '97%', level3: '95%' },
              { range: '10万元～50万元', level1: '85%', level2: '85%', level3: '85%' }
            ],
            headers: ['费用段', '一级医院', '二级医院', '三级医院'],
            note: '住院封顶线50万元含基本医保和大额医疗互助。退休人员报销比例在此基础上另有倾斜。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊（急）诊待遇',
            deductible: '一级及以下100元；二、三级550元',
            cap: '年度封顶5000元',
            details: [
              { level: '一级及以下医院', deductible: '100元', rate: '55%' },
              { level: '二级、三级医院', deductible: '550元', rate: '50%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '居民医保门诊封顶线为5000元/年，保障水平低于职工医保。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '一级300元；二级800元；三级1300元',
            cap: '年度封顶25万元',
            details: [
              { level: '一级及以下医院', deductible: '300元', rate: '80%' },
              { level: '二级医院', deductible: '800元', rate: '78%' },
              { level: '三级医院', deductible: '1300元', rate: '75%~78%' }
            ],
            headers: ['医院级别', '起付线（首次住院）', '报销比例'],
            note: '居民医保住院封顶25万元，远低于职工医保的50万元。'
          }
        }
      }
    }
  },

  jilin: {
    name: '吉林省',
    cities: {
      changchun: {
        name: '长春市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '一级及以下不设起付线；二级200元；三级300元',
            cap: '年度限额2500元',
            details: [
              { level: '一级及以下', deductible: '不设', rate_active: '60%', rate_retired: '62%' },
              { level: '二级', deductible: '200元', rate_active: '55%', rate_retired: '57%' },
              { level: '三级', deductible: '300元', rate_active: '50%', rate_retired: '52%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '退休人员在在职比例基础上提高2个百分点。门诊慢性病报销70%，年度限额6500元。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '一级200元；二级400元；三级（市级）700元；三级（省级）1200元',
            cap: '基本医保年度最高支付20万元；大额补助最高50万元',
            details: [
              { level: '一级及以下', deductible: '200元', rate_active: '91%', rate_retired: '93%' },
              { level: '二级', deductible: '400元', rate_active: '91%', rate_retired: '93%' },
              { level: '三级（市级）', deductible: '700元', rate_active: '88%', rate_retired: '90%' },
              { level: '三级（省级）', deductible: '1200元', rate_active: '85%', rate_retired: '87%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '住院年度起付标准累计6000元，累计达到后再次入院不再承担起付标准。大额医疗费用补助：自付合规费用超9000元可二次报销，最高50万元。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '一级及以下不设起付线；二级200元',
            cap: '年度限额1000元',
            details: [
              { level: '一级及以下', deductible: '不设', rate: '50%' },
              { level: '二级', deductible: '200元', rate: '50%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '门诊慢性病报销60%，普通门诊+慢病总额度不突破6500元。门诊特殊疾病执行住院报销比例。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '一级200元；二级400元；三级（市级）800元；三级（省级）1200元',
            cap: '基本医保年度最高支付20万元；大病保险最高40万元',
            details: [
              { level: '一级及以下', deductible: '200元', rate: '80%~90%' },
              { level: '二级', deductible: '400元', rate: '70%~80%' },
              { level: '三级（市级）', deductible: '800元', rate: '60%~70%' },
              { level: '三级（省级）', deductible: '1200元', rate: '55%~65%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '住院年度起付标准累计5000元（学生儿童、低保对象2500元）。大病保险起付线14000元，分段报销60%~80%。'
          }
        }
      },
      jilin: {
        name: '吉林市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '按医院级别设定',
            cap: '年度限额参照省直标准',
            details: [
              { level: '一级及以下', deductible: '不设', rate_active: '60%', rate_retired: '62%' },
              { level: '二级', deductible: '200元', rate_active: '55%', rate_retired: '57%' },
              { level: '三级', deductible: '300元', rate_active: '50%', rate_retired: '52%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '吉林市门诊待遇与省直标准基本一致。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '一级400元；二级800元；三级1100元',
            cap: '基本医保年度最高支付9万元；大额补充保险分段报销',
            details: [
              { level: '一级及以下', deductible: '400元', rate: '80%~90%' },
              { level: '二级', deductible: '800元', rate: '70%~80%' },
              { level: '三级', deductible: '1100元', rate: '55%~65%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '在职职工报销85%，退休人员报销90%。大额补充保险：1-10万元报90%，10-20万元报93%，20-30万元报96%。乙类项目先自付10%后进入报销。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '一级及以下不设；二级200元',
            cap: '年度限额1000元',
            details: [
              { level: '一级及以下', deductible: '不设', rate: '50%' },
              { level: '二级', deductible: '200元', rate: '50%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '门诊待遇与长春市基本一致。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '一级400元；二级800元；三级1100元',
            cap: '基本医保年度最高支付20万元；大病保险最高40万元',
            details: [
              { level: '一级及以下', deductible: '400元', rate: '80%' },
              { level: '二级', deductible: '800元', rate: '70%' },
              { level: '三级', deductible: '1100元', rate: '55%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '大病保险：个人负担超1.2万元部分进入大病保险，0-1万元报60%，1-10万元报70%，10万元以上报80%。'
          }
        }
      },
      siping: {
        name: '四平市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '按医院级别设定',
            cap: '年度限额参照省直标准',
            details: [
              { level: '一级及以下', deductible: '不设', rate_active: '60%', rate_retired: '62%' },
              { level: '二级', deductible: '200元', rate_active: '55%', rate_retired: '57%' },
              { level: '三级', deductible: '300元', rate_active: '50%', rate_retired: '52%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '四平市职工医保门诊待遇与省直标准一致。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '按医院级别设定',
            cap: '基本医保年度最高支付20万元；大额补助最高50万元',
            details: [
              { level: '一级及以下', deductible: '200元', rate_active: '91%', rate_retired: '93%' },
              { level: '二级', deductible: '400元', rate_active: '91%', rate_retired: '93%' },
              { level: '三级', deductible: '700~1200元', rate_active: '85%~88%', rate_retired: '87%~90%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '住院待遇与长春市基本一致。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '一级及以下不设；二级200元',
            cap: '年度限额1000元',
            details: [
              { level: '一级及以下', deductible: '不设', rate: '50%' },
              { level: '二级', deductible: '200元', rate: '50%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '门诊待遇与长春市基本一致。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '一级不设；二级1000元；三级2000元',
            cap: '基本医保年度最高支付20万元；大病保险最高40万元',
            details: [
              { level: '一级医院', deductible: '不设', rate_student: '85%', rate_other: '80%' },
              { level: '二级医院', deductible: '1000元', rate_student: '70%', rate_other: '65%' },
              { level: '三级医院', deductible: '2000元', rate_student: '55%', rate_other: '50%' }
            ],
            headers: ['医院级别', '起付线', '学生儿童/老人', '其他居民'],
            note: '学生、儿童、70周岁以上老年人在各级医院报销比例比其他居民高5个百分点。乙类项目先自付10%后报销。异地住院按规定办理手续的降低10个百分点，未办理降低20个百分点。'
          }
        }
      },
      baicheng: {
        name: '白城市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '一级及以下不设；二级200元；三级300元',
            cap: '年度限额2500元',
            details: [
              { level: '一级及以下', deductible: '不设', rate_active: '60%', rate_retired: '62%' },
              { level: '二级', deductible: '200元', rate_active: '55%', rate_retired: '57%' },
              { level: '三级', deductible: '300元', rate_active: '50%', rate_retired: '52%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '白城市职工医保门诊待遇与省直标准一致。退休人员在在职比例基础上提高2个百分点。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '一级400元；二级800元；三级1100元',
            cap: '基本医保年度最高支付9万元；大额补充保险最高21万元',
            details: [
              { level: '一级及以下', deductible: '400元', rate_active: '91%', rate_retired: '93%' },
              { level: '二级', deductible: '800元', rate_active: '91%', rate_retired: '93%' },
              { level: '三级', deductible: '1100元', rate_active: '88%', rate_retired: '90%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '基本医保年度最高支付9万元。大额补充保险：9万元以上至30万元部分报销90%。退休人员报销比例比在职人员高2个百分点。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '一级及以下不设；二级200元',
            cap: '年度限额1000元',
            details: [
              { level: '一级及以下', deductible: '不设', rate: '50%' },
              { level: '二级', deductible: '200元', rate: '50%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '门诊待遇与全省统一标准一致。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '一级不设；二级500元；三级800元',
            cap: '基本医保年度最高支付20万元；大病保险最高40万元',
            details: [
              { level: '一级医院', deductible: '不设', rate_student: '85%', rate_other: '80%' },
              { level: '二级医院', deductible: '500元', rate_student: '70%', rate_other: '65%' },
              { level: '三级医院', deductible: '800元', rate_student: '55%', rate_other: '50%' }
            ],
            headers: ['医院级别', '起付线', '学生儿童/老人', '其他居民'],
            note: '学生、儿童、70周岁以上老年人在各级医院报销比例比其他居民高5个百分点。大病保险起付线12000元，0~1万报60%，1~5万报65%，5~10万报70%，10万以上报75%。特困、低保等困难群体起付线降低50%，各段报销比例提高5个百分点。'
          }
        }
      }
    }
  },

  henan: {
    name: '河南省',
    cities: {
      zhengzhou: {
        name: '郑州市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '三级（一类）80元；二级（二类）50元；一级（三类）30元',
            cap: '年度起付线累计封顶300元',
            details: [
              { level: '一类（三级甲等）', deductible: '80元', rate_active: '55%', rate_retired: '60%' },
              { level: '二类（三级乙等/二级甲等）', deductible: '50元', rate_active: '60%', rate_retired: '65%' },
              { level: '三类（二级乙等及以下）', deductible: '30元', rate_active: '65%', rate_retired: '70%' }
            ],
            headers: ['医院类别', '起付线', '在职比例', '退休比例'],
            note: '年度内起付线累计达到300元后不再扣减起付线。退休人员在在职比例基础上提高5个百分点。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '乡镇卫生院200元；二级400~600元；三级800~1200元',
            cap: '基本医保年度最高支付15万元；大额补助最高40万元',
            details: [
              { level: '乡镇卫生院/一级', deductible: '200元', rate_active: '88%~92%', rate_retired: '91%~95%' },
              { level: '二级医院', deductible: '400~600元', rate_active: '85%~88%', rate_retired: '88%~92%' },
              { level: '三级医院', deductible: '800~1200元', rate_active: '82%~85%', rate_retired: '85%~88%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '在中医医院住院起付线降低100元，使用中医药服务报销比例提高5%。大额医疗费用补助封顶40万元。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '县级及以上按次40元（一天内同一机构多次就诊只负担一次）',
            cap: '年度限额350元',
            details: [
              { level: '乡镇卫生院/村卫生室', deductible: '不设', rate: '50%~60%' },
              { level: '县级及以上', deductible: '每次40元', rate: '50%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '高血压、糖尿病"两病"门诊不设起付线，年度限额480元。门诊慢性病（33个病种）报销70%，门诊重特大疾病（10个病种）报销80%。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '乡镇卫生院200元；二级400~600元；三级800~1200元',
            cap: '基本医保年度最高支付15万元；大病保险最高40万元',
            details: [
              { level: '乡镇卫生院', deductible: '200元', rate: '80%' },
              { level: '二级医院', deductible: '400~600元', rate: '70%~75%' },
              { level: '三级医院', deductible: '800~1200元', rate: '60%~65%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '14周岁及以下住院起付线减半；年度内第二次及以后住院起付线减半；在中医医院住院起付线降低100元，使用中医药服务报销比例提高5%。大病保险：特困、低保人群取消封顶线。'
          }
        }
      },
      luoyang: {
        name: '洛阳市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '三级（一类）80元；二级（二类）50元；一级（三类）30元',
            cap: '年度起付线累计封顶300元',
            details: [
              { level: '一类（三级甲等）', deductible: '80元', rate_active: '55%', rate_retired: '60%' },
              { level: '二类（三级乙等/二级甲等）', deductible: '50元', rate_active: '60%', rate_retired: '65%' },
              { level: '三类（二级乙等及以下）', deductible: '30元', rate_active: '65%', rate_retired: '70%' }
            ],
            headers: ['医院类别', '起付线', '在职比例', '退休比例'],
            note: '河南省内职工医保门诊待遇实行省级统筹，各地市标准基本一致。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '按医院级别设置不同起付线',
            cap: '基本医保年度最高支付15万元；大额补助最高40万元',
            details: [
              { level: '乡镇卫生院/一级', deductible: '200元', rate_active: '88%~92%', rate_retired: '91%~95%' },
              { level: '二级医院', deductible: '400~600元', rate_active: '85%~88%', rate_retired: '88%~92%' },
              { level: '三级医院', deductible: '800~1200元', rate_active: '82%~85%', rate_retired: '85%~88%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '洛阳市职工医保住院待遇与郑州市基本一致，执行河南省统一标准。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '县级及以上按次40元',
            cap: '年度限额350元',
            details: [
              { level: '乡镇卫生院/村卫生室', deductible: '不设', rate: '50%~60%' },
              { level: '县级及以上', deductible: '每次40元', rate: '50%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '高血压、糖尿病"两病"门诊不设起付线，年度限额480元。门诊慢性病报销70%。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '按医院级别设置',
            cap: '基本医保年度最高支付15万元；大病保险最高40万元',
            details: [
              { level: '乡镇卫生院', deductible: '200元', rate: '80%' },
              { level: '二级医院', deductible: '400~600元', rate: '70%~75%' },
              { level: '三级医院', deductible: '800~1200元', rate: '60%~65%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '14周岁及以下住院起付线减半；年度内第二次及以后住院起付线减半；中医医院起付线降低100元，中医药服务报销比例提高5%。大病保险：起付线1.1万元，1.1-10万元报60%，10万元以上报70%，封顶40万元。特困、低保人群起付线降至0.55万元，报销比例提高5个百分点，取消封顶线。'
          }
        }
      },
      nanyang: {
        name: '南阳市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '三级（一类）80元；二级（二类）50元；一级（三类）30元',
            cap: '年度起付线累计封顶300元',
            details: [
              { level: '一类（三级甲等）', deductible: '80元', rate_active: '55%', rate_retired: '60%' },
              { level: '二类（三级乙等/二级甲等）', deductible: '50元', rate_active: '60%', rate_retired: '65%' },
              { level: '三类（二级乙等及以下）', deductible: '30元', rate_active: '65%', rate_retired: '70%' }
            ],
            headers: ['医院类别', '起付线', '在职比例', '退休比例'],
            note: '河南省内职工医保门诊待遇实行省级统筹，各地市标准基本一致。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '市域内600元；市域外省内1500元；省外2000元',
            cap: '基本医保年度最高支付6万元；大额医疗保险54万元',
            details: [
              { level: '一级医疗机构', deductible: '600元', rate_active: '88%', rate_retired: '93%' },
              { level: '二级医疗机构', deductible: '600元', rate_active: '83%', rate_retired: '88%' },
              { level: '三级医疗机构', deductible: '600元', rate_active: '78%', rate_retired: '83%' }
            ],
            headers: ['医院级别', '起付线（市域内）', '在职比例', '退休比例'],
            note: '市域内每次住院起付标准统一为600元。退休人员报销比例比在职提高5个百分点。异地转诊/急诊抢救人员报销比例降低不超过10个百分点；非急诊且未转诊人员降低不超过20个百分点。年度最高支付限额60万元（基本医保6万元+大额医疗保险54万元）。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '县级及以上按次40元',
            cap: '年度限额350元',
            details: [
              { level: '乡镇卫生院/村卫生室', deductible: '不设', rate: '50%~60%' },
              { level: '县级及以上', deductible: '每次40元', rate: '50%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '高血压、糖尿病"两病"门诊不设起付线，年度限额480元。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '按医院级别设置',
            cap: '基本医保年度最高支付15万元；大病保险最高40万元',
            details: [
              { level: '乡镇卫生院', deductible: '200元', rate: '80%' },
              { level: '二级医院', deductible: '400~600元', rate: '70%~75%' },
              { level: '三级医院', deductible: '800~1200元', rate: '60%~65%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '14周岁及以下住院起付线减半；年度内第二次及以后住院起付线减半；中医医院起付线降低100元，中医药服务报销比例提高5%。'
          }
        }
      },
      xinxiang: {
        name: '新乡市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '三级（一类）80元；二级（二类）50元；一级（三类）30元',
            cap: '年度起付线累计封顶300元',
            details: [
              { level: '一类（三级甲等）', deductible: '80元', rate_active: '55%', rate_retired: '60%' },
              { level: '二类（三级乙等/二级甲等）', deductible: '50元', rate_active: '60%', rate_retired: '65%' },
              { level: '三类（二级乙等及以下）', deductible: '30元', rate_active: '65%', rate_retired: '70%' }
            ],
            headers: ['医院类别', '起付线', '在职比例', '退休比例'],
            note: '河南省职工医保门诊待遇实行省级统筹，新乡市与全省标准一致。退休人员在在职比例基础上提高5个百分点。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '乡镇卫生院200元；二级400~600元；三级800~1200元',
            cap: '基本医保年度最高支付15万元；大额补助最高40万元',
            details: [
              { level: '乡镇卫生院/一级', deductible: '200元', rate_active: '90%', rate_retired: '93%' },
              { level: '二级医院', deductible: '400~600元', rate_active: '87%', rate_retired: '90%' },
              { level: '三级医院', deductible: '800~1200元', rate_active: '85%', rate_retired: '88%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '在中医医院住院起付线降低100元，使用中医药服务报销比例提高5%。大额医疗费用补助封顶40万元。退休人员报销比例比在职提高3个百分点。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '县级及以上按次40元（一天内同一机构多次就诊只负担一次）',
            cap: '年度限额350元',
            details: [
              { level: '乡镇卫生院/村卫生室', deductible: '不设', rate: '50%~60%' },
              { level: '县级及以上', deductible: '每次40元', rate: '50%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '高血压、糖尿病"两病"门诊不设起付线，年度限额480元（高血压240元，糖尿病320元）。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '乡镇卫生院200元；二级400~600元；三级800~1200元',
            cap: '基本医保年度最高支付15万元；大病保险最高40万元',
            details: [
              { level: '乡镇卫生院', deductible: '200元', rate: '80%' },
              { level: '二级医院', deductible: '400~600元', rate: '75%' },
              { level: '三级医院', deductible: '800~1200元', rate: '65%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '14周岁及以下住院起付线减半；年度内第二次及以后住院起付线减半；中医医院起付线降低100元，中医药服务报销比例提高5%。大病保险起付线1.1万元，1.1~10万报60%，10~20万报70%，20万以上报80%。'
          }
        }
      }
    }
  },

  // ===== 湖北省 =====
  hubei: {
    name: '湖北省',
    cities: {
      wuhan: {
        name: '武汉市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊统筹待遇',
            deductible: '不设起付线',
            cap: '在职3500元/年，退休4500元/年',
            details: [
              { level: '一级医院(含社区/乡镇卫生院)', rate_active: '85%', rate_retired: '90%' },
              { level: '二级医院', rate_active: '65%', rate_retired: '75%' },
              { level: '三级医院', rate_active: '55%', rate_retired: '65%' },
              { level: '定点零售药店', rate_active: '85%', rate_retired: '90%' }
            ],
            headers: ['医院级别', '在职比例', '退休比例'],
            note: '门诊统筹不设起付线。定点零售药店须持合规处方方可使用门诊统筹。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级800元；二级600元；一级400元；社区200元',
            cap: '基本医保年度最高支付24万元；大额医保最高30万元',
            details: [
              { level: '一级医院/社区卫生服务中心', deductible: '200~400元', rate_active: '92%', rate_retired: '94%' },
              { level: '二级医院', deductible: '600元', rate_active: '90%', rate_retired: '92%' },
              { level: '三级医院', deductible: '800元', rate_active: '88%', rate_retired: '90%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '一个保险年度内两次以上(含两次)住院治疗，住院起付标准减半（社区卫生服务中心除外）。24万元以上部分由大额医保支付，报销比例98%。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '基层不设；二级及以上每次30元',
            cap: '年度限额不低于350元',
            details: [
              { level: '乡镇卫生院、村卫生室等基层', deductible: '不设', rate: '50%' },
              { level: '二级及以上医院', deductible: '每次30元', rate: '50%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '在基层医疗机构门诊就医，医保目录内费用可报销50%。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级800元；二级400元；一级200元',
            cap: '基本医保年度最高支付15万元；大病保险最高30万元',
            details: [
              { level: '一级医院', deductible: '200元', rate: '85%' },
              { level: '二级医院', deductible: '400元', rate: '75%' },
              { level: '三级医院', deductible: '800元', rate: '65%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '大病保险起付线1.2万元，1.2~3万报60%，3~10万报70%，10万以上报80%。'
          }
        }
      }
    }
  },

  // ===== 浙江省 =====
  zhejiang: {
    name: '浙江省',
    cities: {
      hangzhou: {
        name: '杭州市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '在职1000元/年；退休300元/年',
            cap: '年度限额10000元',
            details: [
              { level: '三级医院', rate_active: '76%', rate_retired: '82%' },
              { level: '二级医院', rate_active: '80%', rate_retired: '85%' },
              { level: '一级及以下/社区', rate_active: '86%', rate_retired: '92%' }
            ],
            headers: ['医院级别', '在职比例', '退休比例'],
            note: '退休人员门诊起付线仅300元，报销比例比在职高6个百分点。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级800元；二级500元；一级300元',
            cap: '年度最高支付40万元',
            details: [
              { level: '一级医院', deductible: '300元', rate_active: '92%', rate_retired: '94%' },
              { level: '二级医院', deductible: '500元', rate_active: '90%', rate_retired: '92%' },
              { level: '三级医院', deductible: '800元', rate_active: '88%', rate_retired: '90%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '住院起付线按医院级别设置，退休人员报销比例比在职高2个百分点。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '每次10~30元',
            cap: '年度限额1200元',
            details: [
              { level: '基层医疗机构', deductible: '10元', rate: '60%' },
              { level: '二级医院', deductible: '20元', rate: '40%' },
              { level: '三级医院', deductible: '30元', rate: '30%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '门诊待遇向基层医疗机构倾斜，基层报销比例最高。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级800元；二级500元；一级300元',
            cap: '年度最高支付30万元',
            details: [
              { level: '一级医院', deductible: '300元', rate: '85%' },
              { level: '二级医院', deductible: '500元', rate: '75%' },
              { level: '三级医院', deductible: '800元', rate: '65%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '大病保险起付线2.5万元，2.5~10万报60%，10~20万报70%，20万以上报80%。'
          }
        }
      },
      ningbo: {
        name: '宁波市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '在职900元/年；退休300元/年',
            cap: '年度限额12000元',
            details: [
              { level: '社区/基层', rate_active: '85%', rate_retired: '90%' },
              { level: '二级医院', rate_active: '75%', rate_retired: '80%' },
              { level: '三级医院', rate_active: '65%', rate_retired: '70%' }
            ],
            headers: ['医院级别', '在职比例', '退休比例'],
            note: '宁波职工医保门诊待遇与杭州基本一致。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级1200元；二级600元；一级300元',
            cap: '年度最高支付40万元',
            details: [
              { level: '一级医院', deductible: '300元', rate_active: '92%', rate_retired: '94%' },
              { level: '二级医院', deductible: '600元', rate_active: '90%', rate_retired: '92%' },
              { level: '三级医院', deductible: '1200元', rate_active: '86%', rate_retired: '88%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '住院待遇与杭州基本一致。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '每次10~50元',
            cap: '年度限额1500元',
            details: [
              { level: '基层医疗机构', deductible: '10元', rate: '55%' },
              { level: '二级医院', deductible: '30元', rate: '45%' },
              { level: '三级医院', deductible: '50元', rate: '35%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '居民医保门诊待遇与杭州基本一致。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级1200元；二级600元；一级300元',
            cap: '年度最高支付30万元',
            details: [
              { level: '一级医院', deductible: '300元', rate: '85%' },
              { level: '二级医院', deductible: '600元', rate: '75%' },
              { level: '三级医院', deductible: '1200元', rate: '65%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '住院待遇与杭州基本一致。'
          }
        }
      }
    }
  },

  // ===== 广东省 =====
  guangdong: {
    name: '广东省',
    cities: {
      guangzhou: {
        name: '广州市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '不设起付线',
            cap: '年度限额约7200元（上上年度职工年平均工资5%）',
            details: [
              { level: '基层医疗机构', rate: '80%' },
              { level: '其他定点医疗机构', rate: '55%~65%' }
            ],
            headers: ['医院级别', '报销比例'],
            note: '需选定"一大一小一中医"+专科，原则上一年内不变更。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级1600元；二级800元；一级400元',
            cap: '基本医保年度最高支付约47.5万元；大额补助最高约47.5万元',
            details: [
              { level: '一级医院', deductible: '400元', rate_active: '93%', rate_retired: '95%' },
              { level: '二级医院', deductible: '800元', rate_active: '90%', rate_retired: '93%' },
              { level: '三级医院', deductible: '1600元', rate_active: '85%', rate_retired: '88%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '连续住院每超过90天需重新计算起付标准。精神病专科住院起付标准为0元。个人自付累计超2000元部分，补助金按70%支付。超限额后住院按95%支付。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '不设起付线',
            cap: '年度限额约1000元',
            details: [
              { level: '基层医疗机构', rate: '60%' },
              { level: '其他定点医疗机构', rate: '40%~50%' }
            ],
            headers: ['医院级别', '报销比例'],
            note: '居民医保门诊待遇低于职工医保。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级500元；二级300元；一级100元',
            cap: '年度最高支付约25万元',
            details: [
              { level: '一级医院', deductible: '100元', rate: '90%' },
              { level: '二级医院', deductible: '300元', rate: '80%' },
              { level: '三级医院', deductible: '500元', rate: '70%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '学生儿童报销比例比成年居民高5个百分点。'
          }
        }
      },
      shenzhen: {
        name: '深圳市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '不设起付线',
            cap: '一档在职10478元/年，退休12224元/年；二档2619元/年',
            details: [
              { level: '一级以下（社康）', rate: '75%' },
              { level: '二级医院', rate: '65%' },
              { level: '三级医院', rate: '55%' }
            ],
            headers: ['医院级别', '报销比例'],
            note: '一档医保二级以上医院及专科医院限额为总额度50%。个人自付部分可使用医保个人账户余额支付。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '不设起付线',
            cap: '根据连续参保时间：6个月以内1倍平均工资；6~12个月2倍；12~24个月3倍；24~36个月4倍；36~72个月5倍；72个月以上6倍',
            details: [
              { level: '一级以下医院', rate: '94%' },
              { level: '二级医院', rate: '92%' },
              { level: '三级医院', rate: '90%' },
              { level: '退休人员', rate: '95%' }
            ],
            headers: ['医院级别', '报销比例'],
            note: '深圳住院不设起付线。连续参保时间越长，年度支付限额越高。退休人员统一按95%报销。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '不设起付线',
            cap: '年度限额约2000元',
            details: [
              { level: '一级以下（社康）', rate: '75%' },
              { level: '二级医院', rate: '65%' },
              { level: '三级医院', rate: '55%' }
            ],
            headers: ['医院级别', '报销比例'],
            note: '居民医保门诊待遇与二档职工医保基本一致。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '不设起付线',
            cap: '与职工医保相同，按连续参保时间计算',
            details: [
              { level: '一级以下医院', rate: '92%' },
              { level: '二级医院', rate: '91%' },
              { level: '三级医院', rate: '90%' },
              { level: '60周岁以上', rate: '95%' }
            ],
            headers: ['医院级别', '报销比例'],
            note: '深圳住院不设起付线。60周岁以上居民按95%报销。'
          }
        }
      }
    }
  },

  // ===== 四川省 =====
  sichuan: {
    name: '四川省',
    cities: {
      chengdu: {
        name: '成都市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '在职200元/年；退休150元/年',
            cap: '年度限额根据医院级别确定',
            details: [
              { level: '一级及以下医院', rate: '85%' },
              { level: '二级医院', rate: '75%' },
              { level: '三级医院', rate: '65%' }
            ],
            headers: ['医院级别', '报销比例'],
            note: '退休人员起付线更低（150元），报销比例与在职相同。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级800元；二级400元；一级200元',
            cap: '基本医保年度最高支付约30万元；大病互助补充保险另计',
            details: [
              { level: '一级医院', deductible: '200元', rate_active: '92%', rate_retired: '94%' },
              { level: '二级医院', deductible: '400元', rate_active: '90%', rate_retired: '92%' },
              { level: '三级医院', deductible: '800元', rate_active: '88%', rate_retired: '90%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '大病医疗互助补充保险可报销住院、门特、家庭病床等费用。退休人员报销比例比在职高2个百分点。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '不设起付线',
            cap: '年度限额200元（普通居民）；500元（大学生）',
            details: [
              { level: '门诊统筹医疗机构（基层）', rate: '60%' },
              { level: '大学生校医院', rate: '60%' }
            ],
            headers: ['医院级别', '报销比例'],
            note: '大学生外伤门诊50元以上部分按90%报销，限额800元。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级800元；二级400元；一级200元',
            cap: '基本医保年度最高支付约20万元；大病保险另计',
            details: [
              { level: '乡镇卫生院、社区卫生服务中心', rate: '95%' },
              { level: '一级医院', rate: '85%' },
              { level: '二级医院', rate: '75%' },
              { level: '三级医院', rate: '60%' }
            ],
            headers: ['医院级别', '报销比例'],
            note: '成年人分高档（550元/年）和低档（400元/年）缴费，高档报销比例更高。学生儿童统一400元/年。'
          }
        }
      }
    }
  },

  // ===== 江苏省 =====
  jiangsu: {
    name: '江苏省',
    cities: {
      nanjing: {
        name: '南京市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '实行分段累加支付',
            cap: '年度限额15000元',
            details: [
              { level: '社区医疗机构', rate_active: '70%', rate_retired: '80%' },
              { level: '0-1000元（非社区）', rate_active: '40%', rate_retired: '50%' },
              { level: '1000-5000元', rate_active: '60%', rate_retired: '70%' },
              { level: '5000-15000元', rate_active: '65%', rate_retired: '75%' },
              { level: '15000元以上', rate_active: '70%', rate_retired: '80%' }
            ],
            headers: ['费用段/医院级别', '在职比例', '退休比例'],
            note: '社区医疗机构报销比例明显高于非社区。退休人员各段比例比在职高10个百分点。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级1000元；二级500元；一级300元',
            cap: '年度最高支付60万元（含门诊特殊病）',
            details: [
              { level: '一级医院', deductible: '300元', rate_active: '97%', rate_retired: '97%' },
              { level: '二级医院', deductible: '500元', rate_active: '95%', rate_retired: '97%' },
              { level: '三级医院', deductible: '1000元', rate_active: '93%', rate_retired: '95%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '一年内第二次住院起付线降50%，第三次及以上直接免起付线。大病医疗救助和大病保险不设最高支付限额。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '200元（学生儿童100元）',
            cap: '年度限额300-600元',
            details: [
              { level: '社区医疗机构', rate: '50%' },
              { level: '非社区医疗机构', rate: '30%' }
            ],
            headers: ['医院级别', '报销比例'],
            note: '门诊高费用补偿：个人自付2000元以上，社区报50%，非社区报30%，限额2800元。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级1000-1200元；二级500-600元；一级300-400元',
            cap: '年度最高支付36万元',
            details: [
              { level: '一级医院', deductible: '300-400元', rate: '85%-95%' },
              { level: '二级医院', deductible: '500-600元', rate: '75%-85%' },
              { level: '三级医院', deductible: '1000-1200元', rate: '65%-75%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '学生儿童报销比例比成年居民高10个百分点。大病保险起付线1.5万元，分段报销60%-80%。'
          }
        }
      },
      suzhou: {
        name: '苏州市',
        employee: {
          name: '职工医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '在职600元/年；退休400元/年',
            cap: '年度限额13000元（C级机构和药店限额3000元）',
            details: [
              { level: '一级医院及基层医疗机构', rate_active: '80%', rate_retired: '90%' },
              { level: '二级医院', rate_active: '75%', rate_retired: '85%' },
              { level: '三级医院', rate_active: '60%', rate_retired: '70%' },
              { level: '定点零售药店', rate_active: '60%', rate_retired: '70%' }
            ],
            headers: ['医院级别', '在职比例', '退休比例'],
            note: '退休人员起付线更低，报销比例比在职高10个百分点。当年住院和门特累计超35万元以上，门特结付比例统一为95%。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级1000元；二级600元；一级300元',
            cap: '年度最高支付40万元',
            details: [
              { level: '一级医院', deductible: '300元', rate_active: '95%', rate_retired: '97%' },
              { level: '二级医院', deductible: '600元', rate_active: '93%', rate_retired: '95%' },
              { level: '三级医院', deductible: '1000元', rate_active: '90%', rate_retired: '92%' }
            ],
            headers: ['医院级别', '起付线', '在职比例', '退休比例'],
            note: '住院待遇与南京基本一致，退休人员报销比例更高。'
          }
        },
        resident: {
          name: '居民医保',
          outpatient: {
            title: '门诊待遇',
            deductible: '不设起付线',
            cap: '年度限额1200元',
            details: [
              { level: '一级医院及基层定点医疗机构', rate_student: '65%', rate_other: '65%' },
              { level: '二级医院', rate_student: '65%', rate_other: '40%' },
              { level: '三级医院', rate_student: '65%', rate_other: '35%' }
            ],
            headers: ['医院级别', '学生儿童', '其他居民'],
            note: '学生儿童在各级别医院报销比例均为65%，其他居民在基层报65%，二级报40%，三级报35%。'
          },
          inpatient: {
            title: '住院待遇',
            deductible: '三级1000元；二级600元；一级300元',
            cap: '年度最高支付30万元',
            details: [
              { level: '一级医院', deductible: '300元', rate: '85%' },
              { level: '二级医院', deductible: '600元', rate: '75%' },
              { level: '三级医院', deductible: '1000元', rate: '65%' }
            ],
            headers: ['医院级别', '起付线', '报销比例'],
            note: '住院待遇与南京基本一致。当年住院和门慢特累计超35万元以上部分不予结付。'
          }
        }
      }
    }
  }
};

/**
 * 视频占位数据（演示用）
 */
const VIDEO_DATA = [
  {
    id: 1,
    title: '医保报销基本流程详解',
    desc: '3分钟看懂医保报销全流程，从挂号到结算一目了然',
    tag: '基础入门',
    url: 'https://www.nhsa.gov.cn/'
  },
  {
    id: 2,
    title: '职工医保 vs 居民医保',
    desc: '两种医保到底有什么不同？哪种更划算？看完就明白',
    tag: '对比分析',
    url: 'https://www.nhsa.gov.cn/'
  },
  {
    id: 3,
    title: '跨省异地就医报销指南',
    desc: '在外地看病怎么用医保？备案流程、报销比例一次讲清',
    tag: '异地就医',
    url: 'https://fuwu.nhsa.gov.cn/'
  }
];
