const SERVER_PRESETS = {
  // ── CONVERGE IPTV ──────────────────────────────────────────────────────────
  'converge-hbo': { label:'HBO', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.10:6610/001/2/ch00000090990000001065/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BosKg8aLji3LHWqHUI%2FwQyJytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001085&contentid=ch00000000000000001085&videoid=ch00000090990000001065&recommendtype=0&userid=1362658369654&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=UVJL5F87UVBXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-cnn': { label:'CNN International', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.20:6610/001/2/ch00000090990000001073/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrvgzXcrMUV80DAC2bRdJG9ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001113&contentid=ch00000000000000001113&videoid=ch00000090990000001073&recommendtype=0&userid=1018127260612&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=PPMBBFC1MGGXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-celestial-pinoy': { label:'Celestial Movies Pinoy', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.20:6610/001/2/ch00000090990000001077/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrHUpvQtyXgWxpVCozt4hcgytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001136&contentid=ch00000000000000001136&videoid=ch00000090990000001077&recommendtype=0&userid=1863800460286&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=EJ21Z5961VKXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-pbo': { label:'PBO', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.10:6610/001/2/ch00000090990000001078/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bq9SZLE5HgafIcQ2VcLQB9EytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001137&contentid=ch00000000000000001137&videoid=ch00000090990000001078&recommendtype=0&userid=1302493816250&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=52Y01DLD7HXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-viva-cinema': { label:'Viva Cinema', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.18:6610/001/2/ch00000090990000001079/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BoglCgy7TAZamPXsCV8PgebytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001138&contentid=ch00000000000000001138&videoid=ch00000090990000001079&recommendtype=0&userid=1897516127558&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=1Z8S6AOLQ8XXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-tmc': { label:'TMC', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.20:6610/001/2/ch00000090990000001080/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrHx%2Fyl86rMkFVqtHp1NtQIytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001153&contentid=ch00000000000000001153&videoid=ch00000090990000001080&recommendtype=0&userid=1123674387331&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=OWFM2G9EILPXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-solar-sports': { label:'Solar Sports', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001081/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpTfGIKxFqRM2tu30PzY%2FKkytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001087&contentid=ch00000000000000001087&videoid=ch00000090990000001081&recommendtype=0&userid=1572318406990&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=O0NP6KUE17KXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-one-sports': { label:'One Sports', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.18:6610/001/2/ch00000090990000001083/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpiZhzOAmsfItUIS2UHXxD0ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001173&contentid=ch00000000000000001173&videoid=ch00000090990000001083&recommendtype=0&userid=1797679327850&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=RCAJM4IFILAXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-ptv4': { label:'PTV4', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001086/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BogpxrMDVv1bZ%2FeMkgHZmwQytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001175&contentid=ch00000000000000001175&videoid=ch00000090990000001086&recommendtype=0&userid=1252187837705&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=I0ZZE3KB7BIXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-a2z': { label:'A2Z', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.2:6610/001/2/ch00000090990000001087/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqHRrK8UUahwItHhKpXgPXKytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001176&contentid=ch00000000000000001176&videoid=ch00000090990000001087&recommendtype=0&userid=1287297673984&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=U4DB4Z0H2EXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-tv5': { label:'TV5', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.30:6610/001/2/ch00000090990000001088/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Boh0xOsaoSFLqA0PEh9gVjiytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001213&contentid=ch00000000000000001213&videoid=ch00000090990000001088&recommendtype=0&userid=1150006064464&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=J62NMXIGLTMXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-ibc13': { label:'IBC 13', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.2:6610/001/2/ch00000090990000001089/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bo0mldwqx%2BTfpKT3KIgGit9ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001216&contentid=ch00000000000000001216&videoid=ch00000090990000001089&recommendtype=0&userid=1807267584414&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=EKD5DMZZEYVXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-net25': { label:'NET 25', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001090/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpBCCDeDIJn9rDuWx8BszuXytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001217&contentid=ch00000000000000001217&videoid=ch00000090990000001090&recommendtype=0&userid=1645621004526&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=5X13LGN2GQBXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-untv': { label:'UNTV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.10:6610/001/2/ch00000090990000001091/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bp8EKxpteUJNLDuI18c3YYNytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001177&contentid=ch00000000000000001177&videoid=ch00000090990000001091&recommendtype=0&userid=1785051491883&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=7BZSNFMO8LPXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-inc-tv': { label:'INC TV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.18:6610/001/2/ch00000090990000001092/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrC5ZD%2FYbS0KSGrFVJUNIMkytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001178&contentid=ch00000000000000001178&videoid=ch00000090990000001092&recommendtype=0&userid=1760058453659&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=HILNO5G9U9IXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-gma7': { label:'GMA 7', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001093/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BoLvT86fM74ocVChyFS93HUytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001214&contentid=ch00000000000000001214&videoid=ch00000090990000001093&recommendtype=0&userid=1084724632836&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=FGE3OISG4KGXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-rptv': { label:'RPTV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001094/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BplioRPAB6XCf%2FrlkX7xxQZytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001215&contentid=ch00000000000000001215&videoid=ch00000090990000001094&recommendtype=0&userid=1177699247918&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=YBHPP0KWBIFXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-warner-tv': { label:'Warner TV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.18:6610/001/2/ch00000090990000001096/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqRhIO4pq%2FZNG%2BJhjsEpHHCytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001219&contentid=ch00000000000000001219&videoid=ch00000090990000001096&recommendtype=0&userid=1321207134399&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=0QVRZ4LBHCCXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-fashion-tv': { label:'Fashion TV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001102/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Box8fi0tu1Fy8zHjKfT%2BDe7ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001236&contentid=ch00000000000000001236&videoid=ch00000090990000001102&recommendtype=0&userid=1182293234058&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=UV7BK6N91UNXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-light-tv': { label:'Light TV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.20:6610/001/2/ch00000090990000001103/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqkZ6SnNx3gh97OtxQ2ygibytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001179&contentid=ch00000000000000001179&videoid=ch00000090990000001103&recommendtype=0&userid=1847927235474&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=FR3HWWBCXEEXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-ewtn': { label:'EWTN', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.18:6610/001/2/ch00000090990000001104/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Brqe%2B6z8S0P4H4d709E7gynytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001180&contentid=ch00000000000000001180&videoid=ch00000090990000001104&recommendtype=0&userid=1130713546686&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=FGMTXNDRQLDXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-cna': { label:'Channel News Asia', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001106/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqhARVluhpunJiYdQ%2BUDM8fytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001181&contentid=ch00000000000000001181&videoid=ch00000090990000001106&recommendtype=0&userid=1618692244090&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=0A4KF9O3OZU7XX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-arirang': { label:'Arirang', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.10:6610/001/2/ch00000090990000001107/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrA9GNo9at0BwcO0MP5gH5%2BytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001221&contentid=ch00000000000000001221&videoid=ch00000090990000001107&recommendtype=0&userid=1534530444027&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=XCJ3TV5LV9DXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-cinemax': { label:'Cinemax', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.10:6610/001/2/ch00000090990000001108/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BoD7Jkv0l3sE1jz6821dGRWytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001233&contentid=ch00000000000000001233&videoid=ch00000090990000001108&recommendtype=0&userid=1349825919509&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=LAO494UQ9QXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-aliw': { label:'Aliw Channel', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.3:6610/001/2/ch00000090990000001109/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bp%2BWYKp0pXQLOnfpLMLHi2tytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001234&contentid=ch00000000000000001234&videoid=ch00000090990000001109&recommendtype=0&userid=1657667082928&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=JK9HJ5J3VGXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-abc-australia': { label:'ABC Australia', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001111/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpS6W%2B6YCeAzzWlWVs9TWyRytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001273&contentid=ch00000000000000001273&videoid=ch00000090990000001111&recommendtype=0&userid=1836152308422&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=OIM96MPU9AXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-tve': { label:'TVE Internacional', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001112/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bq0ljLQuLaqTKdgvofK6hc4ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001275&contentid=ch00000000000000001275&videoid=ch00000090990000001112&recommendtype=0&userid=1405270067404&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=O5OYCFP87ZQXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-phoenix': { label:'Phoenix Info News', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001113/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrJ%2FmqaM1lrBiCRhhaFxCv%2BytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001274&contentid=ch00000000000000001274&videoid=ch00000090990000001113&recommendtype=0&userid=1615200557296&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=F3CWPRYA79AXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-mindanow': { label:'Mindanow Network', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001123/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrWYLxykQwHejqAgxTqFbr7ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001237&contentid=ch00000000000000001237&videoid=ch00000090990000001123&recommendtype=0&userid=1545743380024&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=7NAS0TOF95HXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-bilyonaryo': { label:'Bilyonaryo Channel', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.18:6610/001/2/ch00000090990000001124/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bo6qHRSRmwulpOoxC1iF%2BpSytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001278&contentid=ch00000000000000001278&videoid=ch00000090990000001124&recommendtype=0&userid=1747224050385&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=I3AR71L33CXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-cartoonito': { label:'Cartoonito', group:'Converge', drm:false, proxyMode:'none',
    url:'http://161.49.17.2:6610/001/2/ch00000090990000001125/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BoZQDeIq8A03ROpfeWN75MYytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001238&contentid=ch00000000000000001238&videoid=ch00000090990000001125&recommendtype=0&userid=1642489849443&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=9X3U5ZPDLQVXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-premier-football': { label:'Premier Football', group:'Converge', drm:false, proxyMode:'none',
    url:'http://161.49.17.2:6610/001/2/ch00000090990000001127/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqqxWqB5I3LphK7WUAFquWrytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001293&contentid=ch00000000000000001293&videoid=ch00000090990000001127&recommendtype=0&userid=1446387897422&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=OY4RBOUL5WXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-spotlight': { label:'Spotlight TV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.30:6610/001/2/ch00000090990000001134/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bo5iGQ4tDytzSdpM9ehJW6pytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001281&contentid=ch00000000000000001281&videoid=ch00000090990000001134&recommendtype=0&userid=1790262524603&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=MG695A5LWR8XXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-premier-sports': { label:'Premier Sports', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.10:6610/001/2/ch00000090990000001135/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BoP1uzasPUQtxzHrrWIYilSytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001282&contentid=ch00000000000000001282&videoid=ch00000090990000001135&recommendtype=0&userid=1603895214902&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=ZGWMVRUB2AQXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-gtv': { label:'GTV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.18:6610/001/2/ch00000090990000001143/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrwAtJC%2BsmBQ5ARU076BdkhytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001313&contentid=ch00000000000000001313&videoid=ch00000090990000001143&recommendtype=0&userid=1590268675436&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=AAIUZ2MAG7XXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-nhk': { label:'NHK World Japan', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.3:6610/001/2/ch00000090990000001145/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqZTKpeZkGzV2we2%2BZ6q6g3ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001315&contentid=ch00000000000000001315&videoid=ch00000090990000001145&recommendtype=0&userid=1553915080287&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=G0CGMZFORK5XXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-cgtn': { label:'CGTN', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001146/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bq0bLdlQQxjquEy7BUYBE%2BOytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001316&contentid=ch00000000000000001316&videoid=ch00000090990000001146&recommendtype=0&userid=1917967408923&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=4ADPFTEPDLCXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-tbn-asia': { label:'TBN Asia', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.30:6610/001/2/ch00000090990000001147/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Br1gDY5x7IZ%2FDqQTvxeS3W1ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001317&contentid=ch00000000000000001317&videoid=ch00000090990000001147&recommendtype=0&userid=1315480960661&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=IK7JAFC7DFXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-tap-tv': { label:'Tap TV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.30:6610/001/2/ch00000090990000001149/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BroVo9XMLpd0k2y9rVerSvmytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001319&contentid=ch00000000000000001319&videoid=ch00000090990000001149&recommendtype=0&userid=1260399616449&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=RY6345WC6DSXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-tap-edge': { label:'Tap Edge', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001150/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bq%2B2uVbDOBwGF5t4YHKR5dbytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001320&contentid=ch00000000000000001320&videoid=ch00000090990000001150&recommendtype=0&userid=1305735838223&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=NUZJDSE8GBEXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-tap-sports': { label:'Tap Sports', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.3:6610/001/2/ch00000090990000001151/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqvuCQC%2BfGfSFGYE2TZKWpbytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001321&contentid=ch00000000000000001321&videoid=ch00000090990000001151&recommendtype=0&userid=1148739009053&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=Z6EHYVCYR3XXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-hallypop': { label:'Hallypop', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001152/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrQQqEzMGzqacd7xs%2FVYEXbytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001373&contentid=ch00000000000000001373&videoid=ch00000090990000001152&recommendtype=0&userid=1181864451786&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=9VC3RX5W7QLXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-living-asia': { label:'Living Asia Channel', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001154/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqiuyXGbkpJmyl8E%2Flkr9IBytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001334&contentid=ch00000000000000001334&videoid=ch00000090990000001154&recommendtype=0&userid=1116046860992&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=2KT43TGXV8SXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-smni': { label:'SMNI Channel', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.10:6610/001/2/ch00000090990000001155/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bop4OXrlwmfDc6Bu48vA%2B4AytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001335&contentid=ch00000000000000001335&videoid=ch00000090990000001155&recommendtype=0&userid=1436446282400&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=ZCER3GW1NZPXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-tv5monde': { label:'TV5 Monde', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.30:6610/001/2/ch00000090990000001156/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrZbWy4P3NKKVNXe3wACXZmytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001336&contentid=ch00000000000000001336&videoid=ch00000090990000001156&recommendtype=0&userid=1384915951397&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=QZOPZ9VOOVLXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-france24': { label:'France 24', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.18:6610/001/2/ch00000090990000001157/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Br79DvzaC5n7CqXniN8aprYytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001337&contentid=ch00000000000000001337&videoid=ch00000090990000001157&recommendtype=0&userid=1349970790575&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=HLVGZN99ZDDXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-rjtv': { label:'RJTV 29', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.10:6610/001/2/ch00000090990000001159/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BreKmZs4H3Zuj6jrvRtgmFqytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001395&contentid=ch00000000000000001395&videoid=ch00000090990000001159&recommendtype=0&userid=1981697457601&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=VPNC8TXZ55DXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-tv-maria': { label:'TV Maria', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001160/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqJiJmfV%2B93mjmGGmqynSohytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001374&contentid=ch00000000000000001374&videoid=ch00000090990000001160&recommendtype=0&userid=1605694488407&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=G669IAJA55PXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-bs-fuji': { label:'BS Fuji', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.18:6610/001/2/ch00000090990000001165/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqH%2B5l99GK8Rg%2FAZvU0C4flytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001376&contentid=ch00000000000000001376&videoid=ch00000090990000001165&recommendtype=0&userid=1293542013193&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=FHCWZ7XXFIVXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-dw': { label:'DW News', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.10:6610/001/2/ch00000090990000001166/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BoTcUYwq3PMi%2FTObKiSY6bDytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001377&contentid=ch00000000000000001377&videoid=ch00000090990000001166&recommendtype=0&userid=1209889128637&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=GFCSNPUV69DXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-dzrh': { label:'DZRH TV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.2:6610/001/2/ch00000090990000001174/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BorTFLlVQhyuanlrUuZnA07ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001322&contentid=ch00000000000000001322&videoid=ch00000090990000001174&recommendtype=0&userid=1099121878948&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=0UTJW5Z23XIXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-oras-ng-himala': { label:'Oras Ng Himala', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001175/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpQqyrYGvsQGfBZz9lkpM7HytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001394&contentid=ch00000000000000001394&videoid=ch00000090990000001175&recommendtype=0&userid=1010875891030&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=1G13UFJCY45XXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-saudi-tv': { label:'Saudi TV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://161.49.17.2:6610/001/2/ch00000090990000001176/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bqx%2BXO6kYP1duDF0CR%2BT7zbytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001413&contentid=ch00000000000000001413&videoid=ch00000090990000001176&recommendtype=0&userid=1635054451771&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=17AVARI79W0IXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-rock-manila': { label:'Rock TV of Manila', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001177/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bq3IoTFSryS9b7zI0P4QXhKytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001414&contentid=ch00000000000000001414&videoid=ch00000090990000001177&recommendtype=0&userid=1440892826941&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=AGE6A6KKG8LXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-cartoon-network': { label:'Cartoon Network', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001178/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrybZ3RAQEBSZeKilHKlOj1ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001396&contentid=ch00000000000000001396&videoid=ch00000090990000001178&recommendtype=0&userid=1894774110158&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=8K2SX2J7IIWXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-all-tv': { label:'ALL TV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.10:6610/001/2/ch00000090990000001179/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bow35sHUcBhGBpxqddBGYEnytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001415&contentid=ch00000000000000001415&videoid=ch00000090990000001179&recommendtype=0&userid=1205050496206&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=02WMA0HI2O3AXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-filam-tv': { label:'Filam TV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://161.49.17.2:6610/001/2/ch00000090990000001195/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bq9JT56AWWQTbgfAlCVVWODytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001417&contentid=ch00000000000000001417&videoid=ch00000090990000001195&recommendtype=0&userid=1009271710165&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=95UH4551P7JXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-lotus-macao': { label:'Lotus Macao', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.20:6610/001/2/ch00000090990000001196/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrUraXHxRLZkchi69sJ%2B10xytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001400&contentid=ch00000000000000001400&videoid=ch00000090990000001196&recommendtype=0&userid=1065444060343&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=9JQRNS5OZKWXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-usa-today': { label:'USA Today', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.20:6610/001/2/ch00000090990000001199/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BoYf5t%2B2bebnbia7IXJABLsytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001434&contentid=ch00000000000000001434&videoid=ch00000090990000001199&recommendtype=0&userid=1672704114701&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=IZGB59APCIXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-bs10': { label:'BS10', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001202/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bo5DOWlb1sl%2Btaq5YYAtO9QytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001421&contentid=ch00000000000000001421&videoid=ch00000090990000001202&recommendtype=0&userid=1162923937911&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=DZNL8HTZEICXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-premier-sports2': { label:'Premier Sports 2', group:'Converge', drm:false, proxyMode:'none',
    url:'http://161.49.17.2:6610/001/2/ch00000090990000001204/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Br3I6nJHzuTbw9BKFgOyZjfytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001464&contentid=ch00000000000000001464&videoid=ch00000090990000001204&recommendtype=0&userid=1844529598285&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=QG5AARDQQ8FXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-bs-nittele': { label:'BS Nittele', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001213/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqVCNWul70O3g%2BsOvpld6kgytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001422&contentid=ch00000000000000001422&videoid=ch00000090990000001213&recommendtype=0&userid=1829774634107&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=HQFPYZNKI2XXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-nhk-bs': { label:'NHK BS', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001214/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqvraU%2BA8%2FN%2B6NCam0oBPn1ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001445&contentid=ch00000000000000001445&videoid=ch00000090990000001214&recommendtype=0&userid=1516257620825&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=N8EJG3JY51DXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-nick-jr': { label:'Nick Jr', group:'Converge', drm:false, proxyMode:'none',
    url:'http://161.49.17.2:6610/001/2/ch00000090990000001215/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BroUjrgwleoSk5QhQ%2F3YakaytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001463&contentid=ch00000000000000001463&videoid=ch00000090990000001215&recommendtype=0&userid=1934700137806&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=YE9AO4IOJFRXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-anc': { label:'ANC', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.18:6610/001/2/ch00000090990000001216/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BoK2PIan60vhUUxnwtpVvgcytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001436&contentid=ch00000000000000001436&videoid=ch00000090990000001216&recommendtype=0&userid=1365005241451&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=4U9VQT70SCCXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-cctv4': { label:'CCTV4', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.10:6610/001/2/ch00000090990000001223/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrXm%2BLs%2BN7C0jX0KTEhSJl3ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001483&contentid=ch00000000000000001483&videoid=ch00000090990000001223&recommendtype=0&userid=1235993277645&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=36FNJHET6H5XXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-gnn': { label:'GNN', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001234/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bp6sHVPy02nySMqUY2vMm%2BjytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001523&contentid=ch00000000000000001523&videoid=ch00000090990000001234&recommendtype=0&userid=1521078532205&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=EP8Z20BUC89XXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-solarflix': { label:'Solarflix', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.18:6610/001/2/ch00000090990000001243/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpbUxUxZzyq5Czg7gUnQAcvytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001543&contentid=ch00000000000000001543&videoid=ch00000090990000001243&recommendtype=0&userid=1633620334084&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=B91ZY82QQ8UXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-celestial-classic': { label:'Celestial Classic Movies', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.18:6610/001/2/ch00000090990000001244/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bp8jImOa2AKrqwa1m%2FJfhceytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001544&contentid=ch00000000000000001544&videoid=ch00000090990000001244&recommendtype=0&userid=1537952098663&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=WEF0S27HC1HXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-dzmm': { label:'DZMM Teleradyo', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.20:6610/001/2/ch00000090990000001249/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Br70JxlZHE85iqqUwY%2BlbxPytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001585&contentid=ch00000000000000001585&videoid=ch00000090990000001249&recommendtype=0&userid=1574307143185&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=8MHILOPG9AVXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-jeepney-tv': { label:'Jeepney TV', group:'Converge', drm:false, proxyMode:'none',
    url:'http://161.49.17.2:6610/001/2/ch00000090990000001250/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpGbNnk2H5Bi8k4yR%2B9AHGFytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001546&contentid=ch00000000000000001546&videoid=ch00000090990000001250&recommendtype=0&userid=1870820485634&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=6T45HYQ6YE3XXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-myx': { label:'MYX Philippines', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001252/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpnsWBpPBgeEj%2FSfIRshYPEytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001673&contentid=ch00000000000000001673&videoid=ch00000090990000001252&recommendtype=0&userid=1016303175118&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=P65O1I3NW1XXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-thrill': { label:'THRILL', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.10:6610/001/2/ch00000090990000001253/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bq7M3KTlp1dzcZcVVxlNmQdytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001563&contentid=ch00000000000000001563&videoid=ch00000090990000001253&recommendtype=0&userid=1896007622720&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=8LJ3RRPRMVYXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-cinemo': { label:'Cinemo!', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.30:6610/001/2/ch00000090990000001254/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpP1%2FTBq4G4yW%2Bysf7XC2GUytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001547&contentid=ch00000000000000001547&videoid=ch00000090990000001254&recommendtype=0&userid=1828619826254&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=RW7BWNI1AISXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-kix': { label:'KIX', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.20:6610/001/2/ch00000090990000001263/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BqszdaNqmegxz2VkIuTd%2B31ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001583&contentid=ch00000000000000001583&videoid=ch00000090990000001263&recommendtype=0&userid=1319115127597&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=D4NMMH3RZQXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-metro-channel': { label:'Metro Channel', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001267/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Br4hyjlpFsJWrmHS5nwWoXTytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001549&contentid=ch00000000000000001549&videoid=ch00000090990000001267&recommendtype=0&userid=1142671346514&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=LTCR16K4MRAXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-cinema-one': { label:'Cinema One', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.158.97.2:6610/001/2/ch00000090990000001283/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Br2cQyuTRlDkHeiqeVidUqqytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001548&contentid=ch00000000000000001548&videoid=ch00000090990000001283&recommendtype=0&userid=1041236685526&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=852NEU8T1ZOXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-kapamilya': { label:'Kapamilya Channel HD', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.2:6610/001/2/ch00000090990000001286/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bqw65FFCygtQMRRIUPF0xuXytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001694&contentid=ch00000000000000001694&videoid=ch00000090990000001286&recommendtype=0&userid=1004802317138&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=CCJLYZ04O9IXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-tap-movies': { label:'Tap Movies', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.20:6610/001/2/ch00000090990000001304/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrqmX9tLke4aZIpUgreyOpNytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001774&contentid=ch00000000000000001774&videoid=ch00000090990000001304&recommendtype=0&userid=1621837627360&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=DE8LQ2K74YXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-tap-action-flix': { label:'Tap Action Flix', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001305/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpahcUJJEYAxPtEef94INw1ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001775&contentid=ch00000000000000001775&videoid=ch00000090990000001305&recommendtype=0&userid=1826997527749&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=BJ80X0UU6VXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-cltv36': { label:'CLTV 36', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.159.20:6610/001/2/ch00000090990000001314/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2Bp7Iya5QVRTA1RELFN4tQIJytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001814&contentid=ch00000000000000001814&videoid=ch00000090990000001314&recommendtype=0&userid=1863730940752&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=689D0763BF7XXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-radio-maria': { label:'Radio Maria', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.26:6610/001/2/ch00000090990000001327/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BoMJQgjeNgI0lKcIWq2Qc67ytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001815&contentid=ch00000000000000001815&videoid=ch00000090990000001327&recommendtype=0&userid=1715152829702&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=4UH5RFC56HXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-xingkong': { label:'Xingkong', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.3:6610/001/2/ch00000090990000001337/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpMjcsBWP9w%2FYVgaofn83OeytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001828&contentid=ch00000000000000001828&videoid=ch00000090990000001337&recommendtype=0&userid=1534004098099&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=6OJMVZ8AUZQXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-knowledge-channel': { label:'Knowledge Channel', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.10:6610/001/2/ch00000090990000001340/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpqUIe1xo9fgdQj%2FdedKSTyytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001832&contentid=ch00000000000000001832&videoid=ch00000090990000001340&recommendtype=0&userid=1586131651828&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=1RR87QJ6AY2XXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-al-jazeera': { label:'Al Jazeera', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.173.10:6610/001/2/ch00000090990000001343/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BpIEgcDfK9VMvZFzWy7ZaCtytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001826&contentid=ch00000000000000001826&videoid=ch00000090990000001343&recommendtype=0&userid=1546142827579&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=2USMKY0PXD5XXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-edge-sports': { label:'Edge Sports', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.18:6610/001/2/ch00000090990000001406/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20Tg5pgSMSITY%2FHYvvCWJRp%2BrD3MimqPOP6OVIBIcXmXdDytokK1MIobcue1ImXa0ZEA%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001926&contentid=ch00000000000000001926&videoid=ch00000090990000001406&recommendtype=0&userid=1198953858973&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=KQCW8SZJ4IXXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },
  'converge-kbs-world': { label:'KBS World', group:'Converge', drm:false, proxyMode:'none',
    url:'http://136.239.158.30:6610/001/2/ch00000090990000001353/manifest.mpd?AuthInfo=v87HD9rEhwHiAdYyrP20TsXah2%2FZLFNNIdWrVrXDMArJao%2B3Joh62iO894OkSinn2%2FjHNuou2Jtxin49X3LQKw%3D%3D&version=v1.0&BreakPoint=0&virtualDomain=001.live_hls.zte.com&programid=ch00000000000000001876&contentid=ch00000000000000001876&videoid=ch00000090990000001353&recommendtype=0&userid=1681064024103&boid=001&stbid=02%3A00%3A00%3A00%3A00%3A00&terminalflag=1&profilecode=&usersessionid=M43OJUQLPCQXXX&NeedJITP=1&JITPMediaType=DASH&JITPDRMType=NO' },

  // ── EXISTING PRESETS (Philippines / International / Test) ──────────────────
  'tv5': { label:'TV5 HD', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/tv5_hd/default1/index.mpd',
    clearKeys:{'2615129ef2c846a9bbd43a641c7303ef':'07c7f996b1734ea288641a68e1cfdc4d'} },
  'Jeepney TV': { label:'Jeepney TV', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://abslive.akamaized.net/dash/live/2027618/jeepneytv/manifest.mpd',
    clearKeys:{'dc9fec234a5841bb8d06e92042c741ec':'225676f32612dc803cb4d0f950d063d0'} },
  'abs-cbn': { label:'Kapamilya Channel', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01006-abs-cbn-kapcha-dash-abscbnono/manifest.mpd',
    clearKeys:{'292dee4236d04054910e9706ee22626b':'b7c5d3220f6eb6e042a2bcb367b5c09b'} },
  'gma': { label:'GMA', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://abslive.akamaized.net/dash/live/2099522/gmapt3/manifest.mpd',
    clearKeys:{'7b5d15a7385546768aca9fd505ad5e16':'f534393c84c1a9c17fa36bc3a4380981'} },
  'CinemaOne': { label:'CinemaOne', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01006-abs-cbn-cinemaone-dash-abscbnono/index.mpd',
    clearKeys:{'58d0e56991194043b8fb82feb4db7276':'c116c612201e178193693eced13d7319'} },
  'tfc': { label:'TFC', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01006-abs-cbn-tfcasia-dash-abscbnono/index.mpd',
    clearKeys:{'9568cc84e1d944f38eac304517eab6fd':'2c8306892361e3fba18cb142f31ec775'} },
  'Teleradyo': { label:'Teleradyo', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01006-abs-cbn-teleradyo-dash-abscbnono/index.mpd',
    clearKeys:{'47c093e0c9fd4f80839a0337da3dd876':'603248b858276f533a13e17f2f48c711'} },
  'myx': { label:'MYX', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01006-abs-cbn-myxnola-dash-abscbnono/index.mpd',
    clearKeys:{'f40a52a3ac9b4702bdd5b735d910fd2f':'35e4893c6e76546085941be3010932d4'} },
  'Cinemo': { label:'Cinemo', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01006-abs-cbn-cinemo-dash-abscbnono/index.mpd',
    clearKeys:{'aa8aebe35ccc4541b7ce6292efcb1bfb':'f06b6031a3604cc6708c14d83f1a1b27'} },
  'NBA TV PH': { label:'NBA TV PH', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/cgnl_nba/default/index.mpd',
    clearKeys:{'d1f8a0c97b3d4e529a6f2c4b8d7e1f90':'58ab331d14b66bf31aca4284e0a3e536'} },
  'PBO': { label:'PBO', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/pbo_sd/default/index.mpd',
    clearKeys:{'dcbdaaa6662d4188bdf97f9f0ca5e830':'31e752b441bd2972f2b98a4b1bc1c7a1'} },
  'ANC PH': { label:'ANC PH', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://abslive.akamaized.net/dash/live/2027618/anc-ph3/manifest.mpd',
    clearKeys:{'b6d6e536f8fa4d8b93627af0128cf00d':'e73c8dcfdea374ae576ced342f6c73a2'} },
  'GMA Life TV': { label:'GMA Life TV', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://abslive.akamaized.net/dash/live/2099522/glife3/manifest.mpd',
    clearKeys:{'5d308ef487f54107b7da758e195ecbd3':'9d4004d4c065dd4b85ad5bd12c35386f'} },
  'HBO HITS': { label:'HBO HITS', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/cg_hbohits/default/index.mpd',
    clearKeys:{'b04ae8017b5b4601a5a0c9060f6d5b7d':'a8795f3bdb8a4778b7e888ee484cc7a1'} },
  'HBO Family': { label:'HBO Family', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/cg_hbofam/default/index.mpd',
    clearKeys:{'872910c843294319800d85f9a0940607':'f79fd895b79c590708cf5e8b5c6263be'} },
  'History': { label:'History', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/dr_historyhd/default/index.mpd',
    clearKeys:{'a7724b7ca2604c33bb2e963a0319968a':'6f97e3e2eb2bade626e0281ec01d3675'} },
  'HBO Signature': { label:'HBO Signature', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/cg_hbosign/default/index.mpd',
    clearKeys:{'a06ca6c275744151895762e0346380f5':'559da1b63eec77b5a942018f14d3f56f'} },
  'Hits Now': { label:'Hits Now', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/cg_hitsnow/default/index.mpd',
    clearKeys:{'f9c3d6b18a2e4d7f9e453b1a8c6d2f70':'ce8874347ec428c624558dcdc3575dd4'} },
  'Cartoon Network': { label:'Cartoon Network', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/cartoonnetworkhd/default/index.mpd',
    clearKeys:{'a2d1f552ff9541558b3296b5a932136b':'cdd48fa884dc0c3a3f85aeebca13d444'} },
  'Animal Planet': { label:'Animal Planet', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/cg_animal_planet_sd/default/index.mpd',
    clearKeys:{'436b69f987924fcbbc06d40a69c2799a':'c63d5b0d7e52335b61aeba4f6537d54d'} },
  'Cinemax': { label:'Cinemax', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://qp-pldt-live-bpk-02-prod.akamaized.net/bpk-tv/cg_cinemax/default/index.mpd',
    clearKeys:{'b207c44332844523a3a3b0469e5652d7':'fe71aea346db08f8c6fbf0592209f955'} },
  'BBC Earth': { label:'BBC Earth', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/cg_bbcearth_hd1/default/index.mpd',
    clearKeys:{'34ce95b60c424e169619816c5181aded':'0e2a2117d705613542618f58bf26fc8e'} },
  'Nickelodeon': { label:'Nickelodeon', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/dr_nickelodeon/default/index.mpd',
    clearKeys:{'9ce58f37576b416381b6514a809bfd8b':'f0fbb758cdeeaddfa3eae538856b4d72'} },
  'Nick Jr.': { label:'Nick Jr.', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://ucdn.mediaquest.com.ph/bpk-tv/dr_nickjr/default/index.mpd',
    clearKeys:{'bab5c11178b646749fbae87962bf5113':'0ac679aad3b9d619ac39ad634ec76bc8'} },
  'ANC Global': { label:'ANC Global', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01006-abs-cbn-anc-global-dash-abscbnono/index.mpd',
    clearKeys:{'4bbdc78024a54662854b412d01fafa16':'8c6c920cf3f7df2087b0ae1a4a8c6058'} },
  'A3 Series': { label:'A3 Series', group:'Philippines', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cache07.zapitv.com/live/eds_c2/atreseries_hd/dash_live_ez/atreseries_hd.mpd',
    clearKeys:{'76322e6a6b954d549c289429922c867a':'5965dab8679d9e6531166fa2883c3fd6'} },
  'AMC': { label:'AMC', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cache07.zapitv.com/live/eds_c2/amc_hd/dash_live_ez/amc_hd.mpd',
    clearKeys:{'135fc8757cb349dc89ffc7174ab2fd49':'065008afac7cba180ac889a965fec7cc'} },
  'AMC Break': { label:'AMC Break', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cache07.zapitv.com/live/eds_c2/blaze/dash_live_ez/blaze.mpd',
    clearKeys:{'bf849c4337464c4682ec95f76b3af9fc':'e2d1e53b9c63394e9db0090e2782a87f'} },
  'AXN': { label:'AXN', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cache07.zapitv.com/live/eds_c2/axn/dash_live_ez/axn.mpd',
    clearKeys:{'e4f79d996c3449fea0186c921d601115':'99c794f08ce50ebe75eb7e57f397f8e3'} },
  'AXN Movie': { label:'AXN Movie', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cache07.zapitv.com/live/eds_c2/axn_white/dash_live_ez/axn_white.mpd',
    clearKeys:{'0cff80d5449a48e9a11865ef1532cecf':'cd64df4904f900d2b513ecc7aa019b32'} },
  'Comedy Central': { label:'Comedy Central', group:'International', drm:true, sys:'clearkey', proxyMode:'none',
    url:'https://cache07.zapitv.com/live/eds_c2/comedy_central/dash_live_ez/comedy_central.mpd',
    clearKeys:{'4c494321b1cc4130a9434e045dd6ebb6':'cd069d281de9589fb46915a6e77513f9'} },
  'nba-nyk-cle': {
    label:'NBA NYK vs CLE', group:'NBA', drm:true, sys:'clearkey', proxyMode:'all',
    url:'https://lpnba.akamaized.net/live-pz/q/hls-wvpr/g0042500304nyk1000445cle/v0-121.m3u8',
    clearKeys:{'41697bdceaf873903f393b4d977383ef':'dd99bc0cae39298d6152cc5e0b9e2aee'}},
  'hls-clear': { label:'HLS Clear', group:'Test', drm:false, proxyMode:'none',
    url:'https://storage.googleapis.com/shaka-demo-assets/angel-one-hls/hls.m3u8' },
  'dash-widevine': { label:'Widevine Test', group:'Test', drm:true, sys:'widevine', proxyMode:'none',
    url:'https://storage.googleapis.com/shaka-demo-assets/angel-one-widevine/dash.mpd',
    license:'https://cwip-shaka-proxy.appspot.com/no_auth' },
  'dash-playready': { label:'PlayReady Test', group:'Test', drm:true, sys:'playready', proxyMode:'none',
    url:'https://storage.googleapis.com/shaka-demo-assets/angel-one-pr/dash.mpd',
    license:'https://test.playready.microsoft.com/service/rightsmanager.asmx?cfg=(persist:false,sl:150)' },
};

const PLAYER_HTML = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>StreamVault</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/shaka-player/4.11.2/shaka-player.compiled.js"><\/script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet"/>
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}

[data-theme="dark"]{
  --page-bg:#18191f;--page-bg-mesh1:rgba(100,80,220,0.22);--page-bg-mesh2:rgba(60,130,255,0.14);--page-bg-mesh3:rgba(180,100,255,0.12);
  --g-fill:rgba(255,255,255,0.055);--g-fill-hover:rgba(255,255,255,0.085);--g-fill-active:rgba(255,255,255,0.11);--g-fill-strong:rgba(255,255,255,0.14);
  --g-border-outer:rgba(255,255,255,0.10);--g-border-inner:rgba(255,255,255,0.22);--g-border-focus:rgba(255,255,255,0.35);
  --g-shine-top:rgba(255,255,255,0.28);--g-shine-body:rgba(255,255,255,0.09);--g-shine-bot:rgba(255,255,255,0.04);
  --g-blur:blur(32px) saturate(1.7) brightness(1.05);--g-blur-light:blur(18px) saturate(1.5);
  --g-shadow:0 2px 0 rgba(255,255,255,0.10) inset,0 -1px 0 rgba(0,0,0,0.25) inset,0 8px 32px rgba(0,0,0,0.55),0 2px 8px rgba(0,0,0,0.35);
  --g-shadow-sm:0 2px 0 rgba(255,255,255,0.08) inset,0 -1px 0 rgba(0,0,0,0.2) inset,0 4px 20px rgba(0,0,0,0.4);
  --g-shadow-pill:0 1px 0 rgba(255,255,255,0.18) inset,0 -1px 0 rgba(0,0,0,0.18) inset,0 6px 24px rgba(0,0,0,0.45),0 1px 4px rgba(0,0,0,0.3);
  --text:rgba(255,255,255,0.93);--text2:rgba(255,255,255,0.54);--text3:rgba(255,255,255,0.26);
  --accent:rgba(168,148,255,0.95);--accent2:rgba(130,108,245,0.8);--accent-fill:rgba(120,100,255,0.18);--accent-border:rgba(168,148,255,0.30);
  --success:rgba(72,218,158,0.95);--danger:rgba(255,90,90,0.95);--warning:rgba(255,185,60,0.95);
  --mnav-bg:rgba(24,26,36,0.92);--mnav-border:rgba(255,255,255,0.18);--mnav-icon:rgba(255,255,255,0.45);--mnav-icon-hover:rgba(255,255,255,0.72);--mnav-shine:rgba(255,255,255,0.40);
  --mnav-shadow:0 1px 0 rgba(255,255,255,0.22) inset,0 -1px 0 rgba(0,0,0,0.22) inset,0 8px 40px rgba(0,0,0,0.60),0 2px 12px rgba(0,0,0,0.35);
  --stop-icon:rgba(255,255,255,0.30);--stop-icon-hover:rgba(255,100,100,0.90);
}
[data-theme="light"]{
  --page-bg:#c4c8dc;--page-bg-mesh1:rgba(120,100,255,0.15);--page-bg-mesh2:rgba(80,150,255,0.10);--page-bg-mesh3:rgba(200,120,255,0.09);
  --g-fill:rgba(255,255,255,0.42);--g-fill-hover:rgba(255,255,255,0.56);--g-fill-active:rgba(255,255,255,0.68);--g-fill-strong:rgba(255,255,255,0.78);
  --g-border-outer:rgba(255,255,255,0.55);--g-border-inner:rgba(255,255,255,0.90);--g-border-focus:rgba(255,255,255,1.0);
  --g-shine-top:rgba(255,255,255,0.85);--g-shine-body:rgba(255,255,255,0.45);--g-shine-bot:rgba(255,255,255,0.15);
  --g-blur:blur(32px) saturate(1.9) brightness(1.08);--g-blur-light:blur(18px) saturate(1.6);
  --g-shadow:0 2px 0 rgba(255,255,255,0.85) inset,0 -1px 0 rgba(160,160,200,0.18) inset,0 8px 32px rgba(100,100,160,0.20),0 2px 8px rgba(100,100,160,0.12);
  --g-shadow-sm:0 2px 0 rgba(255,255,255,0.70) inset,0 -1px 0 rgba(160,160,200,0.12) inset,0 4px 20px rgba(100,100,160,0.15);
  --g-shadow-pill:0 1px 0 rgba(255,255,255,0.92) inset,0 -1px 0 rgba(160,160,200,0.14) inset,0 6px 24px rgba(100,100,160,0.18),0 1px 4px rgba(100,100,160,0.10);
  --text:rgba(28,30,58,0.93);--text2:rgba(28,30,58,0.52);--text3:rgba(28,30,58,0.28);
  --accent:rgba(72,52,200,0.95);--accent2:rgba(90,70,220,0.85);--accent-fill:rgba(72,52,200,0.12);--accent-border:rgba(72,52,200,0.28);
  --success:rgba(18,155,95,0.95);--danger:rgba(195,45,45,0.95);--warning:rgba(175,105,0,0.95);
  --mnav-bg:rgba(210,214,232,0.94);--mnav-border:rgba(255,255,255,0.72);--mnav-icon:rgba(28,30,58,0.40);--mnav-icon-hover:rgba(28,30,58,0.72);--mnav-shine:rgba(255,255,255,0.90);
  --mnav-shadow:0 1px 0 rgba(255,255,255,0.95) inset,0 -1px 0 rgba(160,160,200,0.14) inset,0 8px 40px rgba(100,100,160,0.22),0 2px 12px rgba(100,100,160,0.14);
  --stop-icon:rgba(28,30,58,0.30);--stop-icon-hover:rgba(195,45,45,0.90);
}
:root{--sidebar-w:252px;--right-w:272px;--r:14px;--r-lg:20px;--r-xl:26px;--r-pill:999px;}

html,body{height:100%;background:var(--page-bg);color:var(--text);font-family:'Inter',sans-serif;font-size:14px;-webkit-font-smoothing:antialiased;transition:background 0.45s,color 0.3s;}
body::before{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse 80% 60% at 18% 18%,var(--page-bg-mesh1) 0%,transparent 62%),radial-gradient(ellipse 60% 50% at 82% 82%,var(--page-bg-mesh2) 0%,transparent 62%),radial-gradient(ellipse 50% 40% at 62% 8%,var(--page-bg-mesh3) 0%,transparent 52%);transition:opacity 0.45s;}

.lg{background:var(--g-fill);backdrop-filter:var(--g-blur);-webkit-backdrop-filter:var(--g-blur);border:1px solid var(--g-border-outer);box-shadow:var(--g-shadow);position:relative;overflow:hidden;}
.lg::before{content:'';pointer-events:none;position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 5%,var(--g-shine-top) 30%,var(--g-shine-top) 70%,transparent 95%);border-radius:inherit;z-index:10;}
.lg::after{content:'';pointer-events:none;position:absolute;top:8%;bottom:8%;left:0;width:1px;background:linear-gradient(180deg,transparent,var(--g-shine-body) 30%,var(--g-shine-body) 70%,transparent);z-index:10;}
.lg-sm{background:var(--g-fill-hover);backdrop-filter:var(--g-blur-light);-webkit-backdrop-filter:var(--g-blur-light);border:1px solid var(--g-border-outer);box-shadow:var(--g-shadow-sm);position:relative;overflow:hidden;}
.lg-sm::before{content:'';pointer-events:none;position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 10%,var(--g-shine-body) 40%,var(--g-shine-body) 60%,transparent 90%);z-index:10;}
.lg-pill{background:var(--g-fill-hover);backdrop-filter:var(--g-blur-light);-webkit-backdrop-filter:var(--g-blur-light);border:1px solid var(--g-border-inner);box-shadow:var(--g-shadow-pill);position:relative;overflow:hidden;}
.lg-pill::before{content:'';pointer-events:none;position:absolute;top:0;left:12%;right:12%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-top),transparent);z-index:10;}
.lg-strong{background:var(--g-fill-active);backdrop-filter:var(--g-blur);-webkit-backdrop-filter:var(--g-blur);border:1px solid var(--g-border-inner);box-shadow:var(--g-shadow);position:relative;overflow:hidden;}
.lg-strong::before{content:'';pointer-events:none;position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 5%,var(--g-shine-top) 25%,var(--g-shine-top) 75%,transparent 95%);z-index:10;}
.lg-strong::after{content:'';pointer-events:none;position:absolute;top:6%;bottom:6%;left:0;width:1px;background:linear-gradient(180deg,transparent,var(--g-shine-body) 35%,var(--g-shine-body) 65%,transparent);z-index:10;}

.app{display:flex;height:100dvh;overflow:hidden;position:relative;z-index:1;}

/* ── DRAWER OVERLAY ── */
.drawer-overlay{
  position:fixed;inset:0;
  background:rgba(0,0,0,0.50);
  /* No backdrop-filter — it creates a stacking context that can swallow sidebar touch events */
  z-index:249;
  opacity:0;pointer-events:none;
  transition:opacity 0.25s;
}
.drawer-overlay.show{opacity:1;pointer-events:all;}

/* ── SIDENAV ── */
.sidenav{
  width:var(--sidebar-w);flex-shrink:0;
  background:var(--g-fill-strong);
  backdrop-filter:blur(20px) saturate(1.7);
  -webkit-backdrop-filter:blur(20px) saturate(1.7);
  border-right:1px solid var(--g-border-outer);
  box-shadow:var(--g-shadow),4px 0 24px rgba(0,0,0,0.18);
  display:flex;flex-direction:column;overflow:hidden;
  position:relative;z-index:110;
  transition:transform 0.28s cubic-bezier(0.4,0,0.2,1);
}
.sidenav::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-top) 40%,var(--g-shine-top) 60%,transparent);pointer-events:none;z-index:10;}
.sidenav::after{content:'';position:absolute;top:0;bottom:0;right:0;width:1px;background:linear-gradient(180deg,transparent,var(--g-shine-body) 20%,var(--g-shine-body) 80%,transparent);pointer-events:none;z-index:10;}

.nav-brand{padding:20px 18px 16px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--g-border-outer);flex-shrink:0;position:relative;}
.brand-icon{width:36px;height:36px;border-radius:12px;flex-shrink:0;background:var(--accent-fill);border:1px solid var(--accent-border);display:flex;align-items:center;justify-content:center;backdrop-filter:blur(10px);position:relative;overflow:hidden;box-shadow:0 1px 0 rgba(255,255,255,0.25) inset,0 4px 14px rgba(120,100,255,0.28);}
.brand-icon::before{content:'';position:absolute;top:0;left:10%;right:10%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-top),transparent);}
.brand-icon svg{width:16px;height:16px;fill:var(--accent);position:relative;z-index:1;}
.brand-name{font-size:15px;font-weight:600;letter-spacing:-0.3px;color:var(--text);}
.brand-badge{font-size:9px;font-weight:600;letter-spacing:0.6px;text-transform:uppercase;background:var(--accent-fill);color:var(--accent);border:1px solid var(--accent-border);padding:3px 9px;border-radius:var(--r-pill);margin-left:auto;box-shadow:0 1px 0 rgba(255,255,255,0.2) inset;}
.nav-close{display:none;background:none;border:none;cursor:pointer;color:var(--text2);min-width:44px;min-height:44px;align-items:center;justify-content:center;}
.nav-close svg{width:20px;height:20px;fill:currentColor;}

.nav-scroll{flex:1;overflow-y:auto;overflow-x:hidden;padding:10px 0;}
.nav-scroll::-webkit-scrollbar{width:3px;}
.nav-scroll::-webkit-scrollbar-thumb{background:var(--g-border-inner);border-radius:3px;}
.nav-section-label{padding:12px 18px 5px;font-size:9.5px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:1px;}

.nav-item{display:flex;align-items:center;gap:10px;padding:9px 14px 9px 18px;cursor:pointer;transition:background 0.15s,box-shadow 0.15s;position:relative;min-height:50px;margin:1px 8px;border-radius:var(--r);overflow:hidden;}
.nav-item:hover{background:var(--g-fill-hover);}
.nav-item.active{background:var(--g-fill-active);border:1px solid var(--g-border-inner);box-shadow:0 1px 0 rgba(255,255,255,0.22) inset,0 -1px 0 rgba(0,0,0,0.12) inset,0 4px 16px rgba(0,0,0,0.28);}
.nav-item.active::before{content:'';pointer-events:none;position:absolute;top:0;left:10%;right:10%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-top) 40%,var(--g-shine-top) 60%,transparent);z-index:5;}
.nav-item.active::after{content:'';position:absolute;left:0;top:6px;bottom:6px;width:3px;background:var(--accent);border-radius:0 3px 3px 0;box-shadow:0 0 10px rgba(168,148,255,0.7);}

.nav-ch-icon{width:34px;height:34px;border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:var(--text2);background:var(--g-fill-hover);border:1px solid var(--g-border-outer);letter-spacing:0.3px;transition:all 0.15s;position:relative;overflow:hidden;box-shadow:0 1px 0 rgba(255,255,255,0.14) inset;}
.nav-ch-icon::before{content:'';position:absolute;top:0;left:15%;right:15%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-body),transparent);}
.nav-item.active .nav-ch-icon{background:var(--accent-fill);color:var(--accent);border-color:var(--accent-border);box-shadow:0 1px 0 rgba(255,255,255,0.22) inset,0 2px 10px rgba(120,100,255,0.32);}

.nav-ch-name{font-size:13px;font-weight:500;color:var(--text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.nav-item.active .nav-ch-name{color:var(--text);font-weight:600;}
.nav-ch-meta{font-size:11px;color:var(--text3);margin-top:1px;}
.nav-item.active .nav-ch-meta{color:var(--accent);opacity:0.75;}

.live-dot{width:6px;height:6px;border-radius:50%;background:var(--text3);flex-shrink:0;animation:idlePulse 2s infinite;}
.nav-item.active .live-dot{background:var(--success);animation:liveBlink 1.2s ease-in-out infinite;box-shadow:0 0 8px rgba(72,218,158,0.7);}
@keyframes idlePulse{0%,100%{opacity:0.35;transform:scale(0.8);}50%{opacity:1;transform:scale(1);}}
@keyframes liveBlink{0%,100%{opacity:1;transform:scale(1);}50%{opacity:0.25;transform:scale(0.65);}}
.nav-bars{display:none;align-items:flex-end;gap:2px;height:13px;flex-shrink:0;}
.nav-item.active .nav-bars{display:flex;}
.nav-bar{width:2px;background:var(--accent);border-radius:1px;animation:navbar 0.75s ease-in-out infinite alternate;}
.nav-bar:nth-child(1){height:5px;animation-delay:0s;}.nav-bar:nth-child(2){height:11px;animation-delay:0.12s;}.nav-bar:nth-child(3){height:7px;animation-delay:0.25s;}
@keyframes navbar{from{transform:scaleY(0.3);opacity:0.35;}to{transform:scaleY(1);opacity:1;}}

/* ── TOPBAR ── */
.main{flex:1;min-width:0;display:flex;flex-direction:column;overflow:hidden;}
.topbar{height:58px;flex-shrink:0;padding:0 20px;display:flex;align-items:center;gap:12px;background:var(--g-fill);backdrop-filter:var(--g-blur);-webkit-backdrop-filter:var(--g-blur);border-bottom:1px solid var(--g-border-outer);box-shadow:0 1px 0 rgba(255,255,255,0.18) inset,0 4px 20px rgba(0,0,0,0.22);position:relative;overflow:hidden;}
.topbar::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 5%,var(--g-shine-top) 35%,var(--g-shine-top) 65%,transparent 95%);pointer-events:none;z-index:5;}

/* FIX: menu-btn uses theme-aware color */
.menu-btn{display:none;background:none;border:none;cursor:pointer;color:var(--text2);padding:4px;transition:color 0.15s;min-width:44px;min-height:44px;align-items:center;justify-content:center;}
.menu-btn:hover{color:var(--text);}
.menu-btn svg{width:22px;height:22px;fill:currentColor;}
.topbar-info{flex:1;min-width:0;}
.topbar-title{font-size:16px;font-weight:600;letter-spacing:-0.4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);}
.topbar-subtitle{font-size:11px;color:var(--text3);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}

.theme-toggle{width:38px;height:38px;border-radius:var(--r-pill);flex-shrink:0;cursor:pointer;background:var(--g-fill-hover);border:1px solid var(--g-border-inner);display:flex;align-items:center;justify-content:center;backdrop-filter:blur(14px);position:relative;overflow:hidden;box-shadow:0 1px 0 rgba(255,255,255,0.28) inset,0 -1px 0 rgba(0,0,0,0.14) inset,0 4px 14px rgba(0,0,0,0.25);transition:all 0.2s;color:var(--text2);}
.theme-toggle::before{content:'';position:absolute;top:0;left:15%;right:15%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-top),transparent);}
.theme-toggle:hover{background:var(--g-fill-active);color:var(--text);box-shadow:0 1px 0 rgba(255,255,255,0.36) inset,0 -1px 0 rgba(0,0,0,0.16) inset,0 6px 20px rgba(0,0,0,0.3);}
.theme-toggle svg{width:16px;height:16px;fill:currentColor;transition:transform 0.4s;position:relative;z-index:1;}
[data-theme="light"] .theme-toggle svg{transform:rotate(180deg);}

.cf-badge{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:500;color:var(--success);background:rgba(72,218,158,0.10);border:1px solid rgba(72,218,158,0.28);padding:6px 13px;border-radius:var(--r-pill);flex-shrink:0;white-space:nowrap;backdrop-filter:blur(10px);position:relative;overflow:hidden;box-shadow:0 1px 0 rgba(72,218,158,0.22) inset,0 2px 10px rgba(72,218,158,0.10);}
.cf-badge::before{content:'';position:absolute;top:0;left:18%;right:18%;height:1px;background:linear-gradient(90deg,transparent,rgba(72,218,158,0.5),transparent);}
[data-theme="light"] .cf-badge{color:var(--success);}
.cf-dot{width:6px;height:6px;border-radius:50%;background:var(--success);animation:liveBlink 1.5s infinite;}

/* ── CONTENT ── */
.content{flex:1;min-height:0;display:flex;overflow:hidden;}
.player-col{flex:1;min-width:0;padding:18px 18px 0;display:flex;flex-direction:column;gap:13px;overflow-y:auto;overflow-x:hidden;border-right:1px solid var(--g-border-outer);-webkit-overflow-scrolling:touch;}
.player-col::-webkit-scrollbar{width:3px;}
.player-col::-webkit-scrollbar-thumb{background:var(--g-border-inner);border-radius:3px;}

.player-card{border-radius:var(--r-xl);overflow:hidden;border:1px solid var(--g-border-inner);background:rgba(0,0,0,0.60);aspect-ratio:16/9;position:relative;flex-shrink:0;width:100%;box-shadow:0 2px 0 rgba(255,255,255,0.14) inset,0 -2px 0 rgba(0,0,0,0.3) inset,0 12px 48px rgba(0,0,0,0.6),0 3px 10px rgba(0,0,0,0.4);}
.player-card::before{content:'';position:absolute;top:0;left:6%;right:6%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-top) 30%,var(--g-shine-top) 70%,transparent);z-index:5;pointer-events:none;}
#video{width:100%;height:100%;display:block;object-fit:contain;background:#000;}

.video-overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;z-index:10;transition:opacity 0.3s;background:#05070f;}
[data-theme="dark"] .video-overlay{background:radial-gradient(ellipse at 50% 35%,#0d1024 0%,#05070f 100%);}
[data-theme="light"] .video-overlay{background:radial-gradient(ellipse at 50% 35%,#d8daf0 0%,#c0c4d8 100%);}
.video-overlay.hidden{opacity:0;pointer-events:none;}
.idle-icon{width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;}
[data-theme="dark"] .idle-icon{background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.18);box-shadow:0 1px 0 rgba(255,255,255,0.18) inset,0 4px 14px rgba(0,0,0,0.4);}
[data-theme="light"] .idle-icon{background:rgba(255,255,255,0.55);border:1px solid rgba(255,255,255,0.80);box-shadow:0 1px 0 rgba(255,255,255,0.9) inset,0 4px 14px rgba(100,100,180,0.18);}
.idle-icon::before{content:'';position:absolute;top:0;left:20%;right:20%;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent);}
[data-theme="dark"] .idle-icon svg{width:22px;height:22px;fill:rgba(255,255,255,0.32);}
[data-theme="light"] .idle-icon svg{width:22px;height:22px;fill:rgba(50,55,120,0.45);}
[data-theme="dark"] .idle-text{font-size:14px;color:rgba(255,255,255,0.38);font-weight:500;}
[data-theme="light"] .idle-text{font-size:14px;color:rgba(40,45,100,0.60);font-weight:500;}
[data-theme="dark"] .idle-hint{font-size:12px;color:rgba(255,255,255,0.18);}
[data-theme="light"] .idle-hint{font-size:12px;color:rgba(40,45,100,0.38);}

.status-row{display:flex;align-items:center;gap:10px;padding:11px 18px;border-radius:var(--r-pill);background:var(--g-fill-hover);border:1px solid var(--g-border-inner);backdrop-filter:var(--g-blur-light);-webkit-backdrop-filter:var(--g-blur-light);flex-shrink:0;position:relative;overflow:hidden;box-shadow:var(--g-shadow-pill);}
.status-row::before{content:'';position:absolute;top:0;left:12%;right:12%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-top),transparent);}
.status-dot{width:7px;height:7px;border-radius:50%;background:var(--text3);flex-shrink:0;transition:background 0.3s;}
.status-dot.ready{background:var(--success);box-shadow:0 0 10px rgba(72,218,158,0.6);}
.status-dot.loading{background:var(--warning);animation:idlePulse 0.8s infinite;}
.status-dot.error{background:var(--danger);}
/* FIX: status-text uses theme-aware color */
.status-text{font-size:12px;color:var(--text2);flex:1;font-family:'DM Mono',monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}

.err-hint{font-size:11px;color:var(--warning);background:rgba(255,185,60,0.07);border:1px solid rgba(255,185,60,0.22);border-radius:var(--r);padding:10px 16px;display:none;flex-shrink:0;backdrop-filter:blur(10px);box-shadow:0 1px 0 rgba(255,185,60,0.18) inset;}
.err-hint.show{display:block;}

.stats-row{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;flex-shrink:0;}
.stat-card{border-radius:var(--r-lg);padding:14px 14px 12px;position:relative;overflow:hidden;transition:background 0.2s,border-color 0.2s,box-shadow 0.2s;}
[data-theme="dark"] .stat-card{background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.18);box-shadow:0 2px 0 rgba(255,255,255,0.10) inset,0 4px 20px rgba(0,0,0,0.45);}
[data-theme="light"] .stat-card{background:rgba(255,255,255,0.72);border:1px solid rgba(255,255,255,0.95);box-shadow:0 2px 0 rgba(255,255,255,0.95) inset,0 4px 20px rgba(100,100,160,0.12);}
.stat-card::before{content:'';position:absolute;top:0;left:8%;right:8%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-top) 40%,var(--g-shine-top) 60%,transparent);}
[data-theme="dark"] .stat-card:hover{background:rgba(255,255,255,0.14);border-color:rgba(255,255,255,0.28);}
[data-theme="light"] .stat-card:hover{background:rgba(255,255,255,0.88);border-color:rgba(255,255,255,1);}
.stat-card-label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:7px;}
[data-theme="dark"] .stat-card-label{color:rgba(255,255,255,0.45);}
[data-theme="light"] .stat-card-label{color:rgba(40,45,100,0.50);}
.stat-card-value{font-size:15px;font-weight:700;font-family:'DM Mono',monospace;}
[data-theme="dark"] .stat-card-value{color:rgba(255,255,255,0.95);}
[data-theme="light"] .stat-card-value{color:rgba(28,30,58,0.95);}

/* ── RIGHT PANEL ── */
.right-panel{width:var(--right-w);flex-shrink:0;display:flex;flex-direction:column;overflow:hidden;}
.right-inner{flex:1;overflow-y:auto;padding:18px 14px;display:flex;flex-direction:column;gap:14px;}
.right-inner::-webkit-scrollbar{width:3px;}
.right-inner::-webkit-scrollbar-thumb{background:var(--g-border-inner);border-radius:3px;}

.rcard{border-radius:var(--r-lg);padding:16px;position:relative;overflow:hidden;}
[data-theme="dark"] .rcard{background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);box-shadow:0 2px 0 rgba(255,255,255,0.08) inset,0 4px 20px rgba(0,0,0,0.40);}
[data-theme="light"] .rcard{background:rgba(255,255,255,0.60);border:1px solid rgba(255,255,255,0.92);box-shadow:0 2px 0 rgba(255,255,255,0.92) inset,0 4px 20px rgba(100,100,160,0.10);}
.rcard::before{content:'';position:absolute;top:0;left:8%;right:8%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-top) 40%,var(--g-shine-top) 60%,transparent);}
.rcard::after{content:'';position:absolute;top:8%;bottom:8%;left:0;width:1px;background:linear-gradient(180deg,transparent,var(--g-shine-body) 35%,var(--g-shine-body) 65%,transparent);}
.rcard-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
/* FIX: rcard-title uses theme-aware --text */
.rcard-title{font-size:12px;font-weight:600;color:var(--text);letter-spacing:-0.1px;}
.rcard-icon{width:30px;height:30px;border-radius:10px;background:var(--accent-fill);border:1px solid var(--accent-border);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;box-shadow:0 1px 0 rgba(255,255,255,0.22) inset,0 2px 8px rgba(120,100,255,0.22);}
.rcard-icon::before{content:'';position:absolute;top:0;left:10%;right:10%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-body),transparent);}
.rcard-icon svg{width:14px;height:14px;fill:var(--accent);position:relative;z-index:1;}

.mini-stats{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
.mini-stat{border-radius:var(--r);padding:11px 12px 9px;position:relative;overflow:hidden;}
[data-theme="dark"] .mini-stat{background:rgba(255,255,255,0.09);border:1px solid rgba(255,255,255,0.16);box-shadow:0 1px 0 rgba(255,255,255,0.14) inset;}
[data-theme="light"] .mini-stat{background:rgba(255,255,255,0.65);border:1px solid rgba(255,255,255,0.92);box-shadow:0 1px 0 rgba(255,255,255,0.95) inset;}
.mini-stat::before{content:'';position:absolute;top:0;left:12%;right:12%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-body),transparent);}
.mini-stat-label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.7px;margin-bottom:4px;}
[data-theme="dark"] .mini-stat-label{color:rgba(255,255,255,0.40);}
[data-theme="light"] .mini-stat-label{color:rgba(40,45,100,0.48);}
.mini-stat-value{font-size:13px;font-weight:700;font-family:'DM Mono',monospace;}
[data-theme="dark"] .mini-stat-value{color:rgba(255,255,255,0.95);}
[data-theme="light"] .mini-stat-value{color:rgba(28,30,58,0.95);}

.bitrate-bar-wrap{margin-top:13px;}
/* FIX: bitrate bar label uses explicit theme-aware color */
.bitrate-bar-label{display:flex;justify-content:space-between;font-size:10px;font-weight:600;margin-bottom:7px;}
[data-theme="dark"] .bitrate-bar-label{color:rgba(255,255,255,0.55);}
[data-theme="light"] .bitrate-bar-label{color:rgba(40,45,100,0.60);}
.bitrate-bar{height:5px;border-radius:var(--r-pill);overflow:hidden;background:var(--g-fill-strong);border:1px solid var(--g-border-outer);box-shadow:inset 0 1px 3px rgba(0,0,0,0.22);}
.bitrate-bar-fill{height:100%;background:linear-gradient(90deg,var(--accent2),var(--accent));border-radius:var(--r-pill);transition:width 0.6s ease;}

.quick-channels{display:flex;flex-direction:column;gap:3px;}
.qch-item{display:flex;align-items:center;gap:9px;padding:9px 10px;border-radius:var(--r);cursor:pointer;transition:background 0.12s;min-height:44px;position:relative;overflow:hidden;}
.qch-item:hover{background:var(--g-fill-hover);}
.qch-item.active{background:var(--g-fill-active);border:1px solid var(--g-border-inner);box-shadow:0 1px 0 rgba(255,255,255,0.20) inset,0 3px 12px rgba(0,0,0,0.22);}
.qch-item.active::before{content:'';position:absolute;top:0;left:8%;right:8%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-top),transparent);}
/* FIX: qch-num uses theme vars */
.qch-num{font-size:10px;font-weight:600;font-family:'DM Mono',monospace;color:var(--text3);width:18px;text-align:right;flex-shrink:0;}
.qch-item.active .qch-num{color:var(--accent);}
.qch-dot{width:5px;height:5px;border-radius:50%;background:var(--text3);flex-shrink:0;animation:idlePulse 2s infinite;}
.qch-item.active .qch-dot{background:var(--success);animation:liveBlink 1.2s infinite;box-shadow:0 0 6px rgba(72,218,158,0.7);}
/* FIX: qch-name uses theme vars */
.qch-name{font-size:11px;font-weight:500;color:var(--text2);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.qch-item.active .qch-name{color:var(--text);font-weight:600;}
.qch-group-tag{font-size:9px;padding:2px 8px;border-radius:var(--r-pill);flex-shrink:0;font-weight:600;letter-spacing:0.3px;}

/* ── VIDEO CONTROLS ── */
.vc-bar{position:absolute;bottom:0;left:0;right:0;z-index:15;background:linear-gradient(transparent,rgba(0,0,0,0.78));padding:30px 14px 11px;opacity:0;transition:opacity 0.3s;display:flex;flex-direction:column;gap:5px;pointer-events:none;}
.vc-bar.controls-visible{opacity:1;pointer-events:all;}
.vc-bar.paused{opacity:1;pointer-events:all;}
.vc-progress-wrap{position:relative;height:20px;cursor:pointer;display:flex;align-items:center;}
.vc-buffered,.vc-played{position:absolute;left:0;top:50%;transform:translateY(-50%);height:3px;border-radius:var(--r-pill);pointer-events:none;}
.vc-buffered{background:rgba(255,255,255,0.18);width:0%;border:1px solid rgba(255,255,255,0.08);}
.vc-played{background:linear-gradient(90deg,var(--accent2),var(--accent));width:0%;z-index:1;}
.vc-seek{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;margin:0;-webkit-appearance:none;appearance:none;background:transparent;z-index:2;}
.vc-progress-wrap:hover .vc-buffered,.vc-progress-wrap:hover .vc-played{height:5px;}
.vc-controls{display:flex;align-items:center;gap:4px;}
.vc-btn{background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.22);backdrop-filter:blur(10px);cursor:pointer;color:rgba(255,255,255,0.92);padding:6px;display:flex;align-items:center;justify-content:center;transition:all 0.15s;min-width:36px;min-height:36px;flex-shrink:0;border-radius:10px;position:relative;overflow:hidden;box-shadow:0 1px 0 rgba(255,255,255,0.22) inset,0 2px 8px rgba(0,0,0,0.3);}
.vc-btn::before{content:'';position:absolute;top:0;left:10%;right:10%;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent);}
.vc-btn:hover{background:rgba(255,255,255,0.18);color:#fff;transform:scale(1.05);border-color:rgba(255,255,255,0.36);}
.vc-btn svg{width:17px;height:17px;fill:currentColor;position:relative;z-index:1;}
.vc-time{font-size:11px;font-family:'DM Mono',monospace;color:rgba(255,255,255,0.78);white-space:nowrap;padding:0 6px;}
.vc-live-badge{display:flex;align-items:center;gap:5px;font-size:10px;font-weight:700;letter-spacing:1px;color:#fff;background:rgba(255,70,70,0.75);backdrop-filter:blur(10px);border:1px solid rgba(255,110,110,0.40);padding:3px 10px;border-radius:var(--r-pill);margin-right:4px;box-shadow:0 1px 0 rgba(255,255,255,0.24) inset,0 2px 8px rgba(255,70,70,0.30);position:relative;overflow:hidden;}
.vc-live-badge::before{content:'';position:absolute;top:0;left:15%;right:15%;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent);}
.vc-live-dot{width:5px;height:5px;border-radius:50%;background:#fff;animation:idlePulse 1s infinite;}
.vc-vol{width:60px;cursor:pointer;-webkit-appearance:none;appearance:none;height:3px;border-radius:var(--r-pill);background:rgba(255,255,255,0.22);outline:none;accent-color:var(--accent);}
.vc-vol::-webkit-slider-thumb{-webkit-appearance:none;width:13px;height:13px;border-radius:50%;background:rgba(255,255,255,0.92);cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,0.4),0 0 0 1px rgba(255,255,255,0.3);}

/* ═══════════════════════════════════════════════
   MOBILE FLOATING PILL NAV
   FIX: z-index lowered to 200 so sidebar (300) sits on top.
   All colors use CSS variables for proper light/dark theming.
═══════════════════════════════════════════════ */
.mobile-nav{
  display:none;
  position:fixed;
  bottom:20px;
  left:50%;
  transform:translateX(-50%);
  width:auto;
  /* FIX: Use CSS variables for background/border */
  background:var(--mnav-bg);
  border:1px solid var(--mnav-border);
  backdrop-filter:blur(20px) saturate(1.8);
  -webkit-backdrop-filter:blur(20px) saturate(1.8);
  padding:5px 6px;
  /* FIX: z-index BELOW the sidebar (300) and overlay (250), but above page content */
  z-index:200;
  align-items:center;
  justify-content:center;
  gap:2px;
  border-radius:999px;
  box-shadow:var(--mnav-shadow);
  overflow:visible;
  pointer-events:all;
}
.mobile-nav::before{
  content:'';position:absolute;top:0;left:10%;right:10%;height:1px;
  /* FIX: Use CSS var */
  background:linear-gradient(90deg,transparent,var(--mnav-shine),transparent);
  border-radius:inherit;pointer-events:none;
}

/* Individual nav button */
.mnav-btn{
  display:flex;
  flex-direction:row;
  align-items:center;
  justify-content:center;
  background:none;
  border:none;
  cursor:pointer;
  /* FIX: Use CSS var for icon color */
  color:var(--mnav-icon);
  padding:0;
  font-family:'Inter',sans-serif;
  transition:color 0.15s, background 0.2s, padding 0.2s;
  width:44px;
  height:44px;
  border-radius:999px;
  flex-shrink:0;
  gap:0;
  position:relative;
  -webkit-tap-highlight-color:transparent;
}
.mnav-btn svg{width:22px;height:22px;fill:currentColor;flex-shrink:0;transition:width 0.2s,height 0.2s;}
.mnav-btn:hover{color:var(--mnav-icon-hover);}

/* Active state: amber pill with label */
.mnav-btn.active{
  color:#fff;
  background:linear-gradient(145deg,rgba(255,200,60,0.98),rgba(230,140,20,0.98));
  box-shadow:
    0 1px 0 rgba(255,255,255,0.40) inset,
    0 -1px 0 rgba(0,0,0,0.18) inset,
    0 4px 18px rgba(240,160,30,0.45);
  padding:0 18px;
  width:auto;
  height:44px;
  gap:7px;
  flex-direction:row;
}
.mnav-btn.active svg{width:20px;height:20px;}
.mnav-active-label{
  font-size:13px;font-weight:600;
  white-space:nowrap;letter-spacing:-0.2px;
  display:none;
}
.mnav-btn.active .mnav-active-label{display:inline;}

/* Stop button — uses theme-aware var */
.mnav-btn.stop-btn{color:var(--stop-icon);}
.mnav-btn.stop-btn:hover{color:var(--stop-icon-hover);}

/* ── TOAST ── */
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(14px);background:var(--g-fill-active);border:1px solid var(--g-border-inner);color:var(--text);padding:11px 22px;border-radius:var(--r-pill);font-size:12px;font-weight:500;z-index:999;opacity:0;transition:all 0.22s;pointer-events:none;white-space:nowrap;backdrop-filter:var(--g-blur);box-shadow:0 1px 0 rgba(255,255,255,0.28) inset,0 -1px 0 rgba(0,0,0,0.14) inset,0 8px 32px rgba(0,0,0,0.45);overflow:hidden;}
.toast::before{content:'';position:absolute;top:0;left:12%;right:12%;height:1px;background:linear-gradient(90deg,transparent,var(--g-shine-top),transparent);}
.toast.show{opacity:1;transform:translateX(-50%) translateY(0);}

/* ── RESPONSIVE ── */
@media(max-width:900px){
  :root{--right-w:0px;}
  .right-panel{display:none;}
  .player-col{border-right:none;}
}
@media(max-width:640px){
  html,body{overflow:hidden;}
  .app{height:100dvh;}

  /* Sidebar becomes a fixed drawer — sits ABOVE overlay at z-index 300 */
  .sidenav{
    position:fixed;top:0;left:0;bottom:0;
    z-index:300;
    transform:translateX(-100%);
    pointer-events:none;
    background:rgba(16,18,28,0.98) !important;
    backdrop-filter:none !important;
    -webkit-backdrop-filter:none !important;
    isolation:isolate;
    touch-action:manipulation;
  }
  [data-theme="light"] .sidenav{
    background:rgba(208,212,230,0.98) !important;
  }
  .sidenav.drawer-open{
    transform:translateX(0);
    pointer-events:all;
  }
  /* Overlay sits below the sidebar (300) */
  .drawer-overlay{z-index:249;}

  .menu-btn{display:flex;}
  .nav-close{display:flex;}
  .cf-badge{display:none;}
  .topbar-subtitle{display:none;}
  .stats-row{grid-template-columns:repeat(2,1fr);gap:9px;}
  .player-col{padding:12px 12px 0;gap:10px;padding-bottom:88px;}
  .topbar{padding:0 12px;height:52px;}
  .topbar-title{font-size:15px;}

  /* Show floating pill nav — z-index 200 so sidebar slides OVER it */
  .mobile-nav{display:flex;}

  /* Toast above the pill nav */
  .toast{bottom:90px;z-index:400;}

  /* Better touch scrolling */
  .nav-scroll{
    -webkit-overflow-scrolling:touch;
    overscroll-behavior:contain;
  }
  .nav-item,.qch-item{
    -webkit-tap-highlight-color:transparent;
    touch-action:manipulation;
  }
}
@media(max-width:400px){
  .topbar{padding:0 8px;}
  .mobile-nav{min-width:unset;}
}

/* Remove expensive hover visual changes on touch devices */
@media (hover: none) and (pointer: coarse){
  .nav-item:hover,
  .qch-item:hover,
  .vc-btn:hover{
    background:inherit !important;
    transform:none !important;
    border-color:inherit !important;
  }
}
</style>
</head>
<body>
<div class="drawer-overlay" id="drawer-overlay" onclick="closeSidebar()"></div>
<div class="app">

  <nav class="sidenav" id="sidenav">
    <div class="nav-brand">
      <div class="brand-icon"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
      <span class="brand-name">StreamVault</span>
      <span class="brand-badge">Pro</span>
      <button class="nav-close" onclick="closeSidebar()" aria-label="Close">
        <svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
      </button>
    </div>
    <div class="nav-scroll" id="nav-scroll"></div>
  </nav>

  <div class="main">
    <div class="topbar">
      <button class="menu-btn" id="menu-btn" onclick="openSidebar()" aria-label="Menu">
        <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
      </button>
      <div class="topbar-info">
        <div class="topbar-title" id="topbar-title">StreamVault</div>
        <div class="topbar-subtitle" id="topbar-subtitle">Select a channel to begin</div>
      </div>
      <div class="cf-badge"><div class="cf-dot"></div>CF Active</div>
      <button class="theme-toggle" id="theme-toggle" onclick="toggleTheme()" aria-label="Toggle theme">
        <svg id="theme-icon" viewBox="0 0 24 24">
          <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/>
        </svg>
      </button>
    </div>

    <div class="content">
      <div class="player-col">
        <div class="player-card" id="player-card">
          <div id="shaka-wrap" style="position:absolute;inset:0;">
            <video id="video" playsinline style="width:100%;height:100%;display:block;object-fit:contain;background:#000;"></video>
            <div class="vc-bar" id="vc-bar">
              <div class="vc-progress-wrap">
                <div class="vc-buffered" id="vc-buffered"></div>
                <div class="vc-played" id="vc-played"></div>
                <input type="range" class="vc-seek" id="vc-seek" min="0" max="1000" value="0" step="1"/>
              </div>
              <div class="vc-controls">
                <button class="vc-btn" id="vc-play" onclick="vcTogglePlay()" aria-label="Play/Pause"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/><\/svg><\/button>
                <span class="vc-time" id="vc-time">--:--<\/span>
                <div style="flex:1"><\/div>
                <span class="vc-live-badge" id="vc-live-badge" style="display:none"><span class="vc-live-dot"><\/span>LIVE<\/span>
                <button class="vc-btn" onclick="vcToggleMute()" aria-label="Mute"><svg viewBox="0 0 24 24" id="vc-mute-svg"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/><\/svg><\/button>
                <input type="range" class="vc-vol" id="vc-vol" min="0" max="100" value="100" oninput="vcSetVol(this.value)" aria-label="Volume"/>
                <button class="vc-btn" onclick="vcFullscreen()" aria-label="Fullscreen" id="vc-fs-btn"><svg viewBox="0 0 24 24" id="vc-fs-svg"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/><\/svg><\/button>
              <\/div>
            <\/div>
          <\/div>
          <div class="video-overlay" id="overlay">
            <div class="idle-icon"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
            <div class="idle-text">No channel selected</div>
            <div class="idle-hint">Choose a channel from the sidebar</div>
          </div>
        </div>

        <div class="status-row">
          <div class="status-dot" id="status-dot"></div>
          <span class="status-text" id="status-text">Idle — no stream loaded</span>
        </div>

        <div class="err-hint" id="error-hint">⚠ Stream error — check channel availability or try another.</div>

        <div class="stats-row" style="margin-bottom:18px;">
          <div class="stat-card"><div class="stat-card-label">Resolution</div><div class="stat-card-value" id="stat-res">—</div></div>
          <div class="stat-card"><div class="stat-card-label">Bitrate</div><div class="stat-card-value" id="stat-bitrate">—</div></div>
          <div class="stat-card"><div class="stat-card-label">Engine</div><div class="stat-card-value" id="stat-engine">—</div></div>
          <div class="stat-card"><div class="stat-card-label">Buffer</div><div class="stat-card-value" id="stat-buf">—</div></div>
        </div>
      </div>

      <div class="right-panel">
        <div class="right-inner">
          <div class="rcard">
            <div class="rcard-header">
              <div class="rcard-title">Stream Stats</div>
              <div class="rcard-icon"><svg viewBox="0 0 24 24"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg></div>
            </div>
            <div class="mini-stats">
              <div class="mini-stat"><div class="mini-stat-label">Resolution</div><div class="mini-stat-value" id="rs-res">—</div></div>
              <div class="mini-stat"><div class="mini-stat-label">Engine</div><div class="mini-stat-value" id="rs-engine">—</div></div>
              <div class="mini-stat"><div class="mini-stat-label">Buffer</div><div class="mini-stat-value" id="rs-buf">—</div></div>
              <div class="mini-stat"><div class="mini-stat-label">DRM</div><div class="mini-stat-value" id="rs-drm">—</div></div>
            </div>
            <div class="bitrate-bar-wrap">
              <div class="bitrate-bar-label"><span>Bitrate</span><span id="rs-bitrate">—</span></div>
              <div class="bitrate-bar"><div class="bitrate-bar-fill" id="bitrate-fill" style="width:0%"></div></div>
            </div>
          </div>
          <div class="rcard">
            <div class="rcard-header">
              <div class="rcard-title">Quick Switch</div>
              <div class="rcard-icon"><svg viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg></div>
            </div>
            <div class="quick-channels" id="quick-channels"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- FLOATING PILL NAV -->
<nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
  <button class="mnav-btn active" id="mnav-player" onclick="mnavSwitch('player')" aria-label="Player">
    <svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
    <span class="mnav-active-label">Home</span>
  </button>
  <button class="mnav-btn" id="mnav-channels" onclick="mnavSwitch('channels')" aria-label="Channels">
    <svg viewBox="0 0 24 24"><path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>
    <span class="mnav-active-label">Saved</span>
  </button>
  <button class="mnav-btn" id="mnav-list" onclick="mnavSwitch('list')" aria-label="Channel List">
    <svg viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>
    <span class="mnav-active-label">Channels</span>
  </button>
  <button class="mnav-btn" id="mnav-notif" onclick="mnavSwitch('notif')" aria-label="Notifications">
    <svg viewBox="0 0 24 24"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>
    <span class="mnav-active-label">Alerts</span>
  </button>
  <button class="mnav-btn stop-btn" id="mnav-stop" onclick="stopStream()" aria-label="Stop">
    <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>
    <span class="mnav-active-label">Stop</span>
  </button>
</nav>

<div class="toast" id="toast"></div>

<script>
'use strict';
const PROXY_BASE='/proxy?url=';
let shakaPlayer=null,statsInterval=null,activeKey=null,streamLoaded=false;

function toggleTheme(){
  const html=document.documentElement;
  const next=html.getAttribute('data-theme')==='dark'?'light':'dark';
  html.setAttribute('data-theme',next);
  const icon=document.getElementById('theme-icon');
  if(next==='dark'){
    icon.querySelector('path').setAttribute('d','M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z');
  } else {
    icon.querySelector('path').setAttribute('d','M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0a.996.996 0 0 0 0-1.41l-1.06-1.06zm1.06-12.37l-1.06 1.06a.996.996 0 0 0 0 1.41c.39.39 1.03.39 1.41 0l1.06-1.06a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0zM7.05 18.36l-1.06 1.06a.996.996 0 0 0 0 1.41c.39.39 1.03.39 1.41 0l1.06-1.06a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0z');
  }
  try{localStorage.setItem('sv-theme',next);}catch(e){}
}
(function initTheme(){
  try{
    const t=localStorage.getItem('sv-theme');
    if(t){
      document.documentElement.setAttribute('data-theme',t);
      if(t==='light'){
        const icon=document.getElementById('theme-icon');
        if(icon)icon.querySelector('path').setAttribute('d','M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0a.996.996 0 0 0 0-1.41l-1.06-1.06zm1.06-12.37l-1.06 1.06a.996.996 0 0 0 0 1.41c.39.39 1.03.39 1.41 0l1.06-1.06a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0zM7.05 18.36l-1.06 1.06a.996.996 0 0 0 0 1.41c.39.39 1.03.39 1.41 0l1.06-1.06a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0z');
      }
    }
  }catch(e){}
})();

const CHANNELS=[
  {key:'tv5',label:'TV5 HD',group:'Philippines',drm:true},
  {key:'Jeepney TV',label:'Jeepney TV',group:'Philippines',drm:true},
  {key:'abs-cbn',label:'Kapamilya Channel',group:'Philippines',drm:true},
  {key:'gma',label:'GMA',group:'Philippines',drm:true},
  {key:'CinemaOne',label:'CinemaOne',group:'Philippines',drm:true},
  {key:'tfc',label:'TFC',group:'Philippines',drm:true},
  {key:'Teleradyo',label:'Teleradyo',group:'Philippines',drm:true},
  {key:'myx',label:'MYX',group:'Philippines',drm:true},
  {key:'Cinemo',label:'Cinemo',group:'Philippines',drm:true},
  {key:'NBA TV PH',label:'NBA TV PH',group:'Philippines',drm:true},
  {key:'PBO',label:'Pinoy Box Office',group:'Philippines',drm:true},
  {key:'ANC PH',label:'ANC PH',group:'Philippines',drm:true},
  {key:'GMA Life TV',label:'GMA Life TV',group:'Philippines',drm:true},
  
  // Converge IPTV Channels
  {key:'converge-hbo',label:'HBO',group:'Converge',drm:false},
  {key:'converge-cnn',label:'CNN International',group:'Converge',drm:false},
  {key:'converge-celestial-pinoy',label:'Celestial Movies Pinoy',group:'Converge',drm:false},
  {key:'converge-pbo',label:'PBO',group:'Converge',drm:false},
  {key:'converge-viva-cinema',label:'Viva Cinema',group:'Converge',drm:false},
  {key:'converge-tmc',label:'TMC',group:'Converge',drm:false},
  {key:'converge-solar-sports',label:'Solar Sports',group:'Converge',drm:false},
  {key:'converge-one-sports',label:'One Sports',group:'Converge',drm:false},
  {key:'converge-ptv4',label:'PTV4',group:'Converge',drm:false},
  {key:'converge-a2z',label:'A2Z',group:'Converge',drm:false},
  {key:'converge-tv5',label:'TV5',group:'Converge',drm:false},
  {key:'converge-ibc13',label:'IBC 13',group:'Converge',drm:false},
  {key:'converge-net25',label:'NET 25',group:'Converge',drm:false},
  {key:'converge-untv',label:'UNTV',group:'Converge',drm:false},
  {key:'converge-inc-tv',label:'INC TV',group:'Converge',drm:false},
  {key:'converge-gma7',label:'GMA 7',group:'Converge',drm:false},
  {key:'converge-rptv',label:'RPTV',group:'Converge',drm:false},
  {key:'converge-warner-tv',label:'Warner TV',group:'Converge',drm:false},
  {key:'converge-fashion-tv',label:'Fashion TV',group:'Converge',drm:false},
  {key:'converge-light-tv',label:'Light TV',group:'Converge',drm:false},
  {key:'converge-ewtn',label:'EWTN',group:'Converge',drm:false},
  {key:'converge-cna',label:'Channel News Asia',group:'Converge',drm:false},
  {key:'converge-arirang',label:'Arirang',group:'Converge',drm:false},
  {key:'converge-cinemax',label:'Cinemax',group:'Converge',drm:false},
  {key:'converge-aliw',label:'Aliw Channel',group:'Converge',drm:false},
  {key:'converge-abc-australia',label:'ABC Australia',group:'Converge',drm:false},
  {key:'converge-tve',label:'TVE Internacional',group:'Converge',drm:false},
  {key:'converge-phoenix',label:'Phoenix Info News',group:'Converge',drm:false},
  {key:'converge-mindanow',label:'Mindanow Network',group:'Converge',drm:false},
  {key:'converge-bilyonaryo',label:'Bilyonaryo Channel',group:'Converge',drm:false},
  {key:'converge-cartoonito',label:'Cartoonito',group:'Converge',drm:false},
  {key:'converge-premier-football',label:'Premier Football',group:'Converge',drm:false},
  {key:'converge-spotlight',label:'Spotlight TV',group:'Converge',drm:false},
  {key:'converge-premier-sports',label:'Premier Sports',group:'Converge',drm:false},
  {key:'converge-gtv',label:'GTV',group:'Converge',drm:false},
  {key:'converge-nhk',label:'NHK World Japan',group:'Converge',drm:false},
  {key:'converge-cgtn',label:'CGTN',group:'Converge',drm:false},
  {key:'converge-tbn-asia',label:'TBN Asia',group:'Converge',drm:false},
  {key:'converge-tap-tv',label:'Tap TV',group:'Converge',drm:false},
  {key:'converge-tap-edge',label:'Tap Edge',group:'Converge',drm:false},
  {key:'converge-tap-sports',label:'Tap Sports',group:'Converge',drm:false},
  {key:'converge-hallypop',label:'Hallypop',group:'Converge',drm:false},
  {key:'converge-living-asia',label:'Living Asia Channel',group:'Converge',drm:false},
  {key:'converge-smni',label:'SMNI Channel',group:'Converge',drm:false},
  {key:'converge-tv5monde',label:'TV5 Monde',group:'Converge',drm:false},
  {key:'converge-france24',label:'France 24',group:'Converge',drm:false},
  {key:'converge-rjtv',label:'RJTV 29',group:'Converge',drm:false},
  {key:'converge-tv-maria',label:'TV Maria',group:'Converge',drm:false},
  {key:'converge-bs-fuji',label:'BS Fuji',group:'Converge',drm:false},
  {key:'converge-dw',label:'DW News',group:'Converge',drm:false},
  {key:'converge-dzrh',label:'DZRH TV',group:'Converge',drm:false},
  {key:'converge-oras-ng-himala',label:'Oras Ng Himala',group:'Converge',drm:false},
  {key:'converge-saudi-tv',label:'Saudi TV',group:'Converge',drm:false},
  {key:'converge-rock-manila',label:'Rock TV of Manila',group:'Converge',drm:false},
  {key:'converge-cartoon-network',label:'Cartoon Network',group:'Converge',drm:false},
  {key:'converge-all-tv',label:'ALL TV',group:'Converge',drm:false},
  {key:'converge-filam-tv',label:'Filam TV',group:'Converge',drm:false},
  {key:'converge-lotus-macao',label:'Lotus Macao',group:'Converge',drm:false},
  {key:'converge-usa-today',label:'USA Today',group:'Converge',drm:false},
  {key:'converge-bs10',label:'BS10',group:'Converge',drm:false},
  {key:'converge-premier-sports2',label:'Premier Sports 2',group:'Converge',drm:false},
  {key:'converge-bs-nittele',label:'BS Nittele',group:'Converge',drm:false},
  {key:'converge-nhk-bs',label:'NHK BS',group:'Converge',drm:false},
  {key:'converge-nick-jr',label:'Nick Jr',group:'Converge',drm:false},
  {key:'converge-anc',label:'ANC',group:'Converge',drm:false},
  {key:'converge-cctv4',label:'CCTV4',group:'Converge',drm:false},
  {key:'converge-gnn',label:'GNN',group:'Converge',drm:false},
  {key:'converge-solarflix',label:'Solarflix',group:'Converge',drm:false},
  {key:'converge-celestial-classic',label:'Celestial Classic Movies',group:'Converge',drm:false},
  {key:'converge-dzmm',label:'DZMM Teleradyo',group:'Converge',drm:false},
  {key:'converge-jeepney-tv',label:'Jeepney TV',group:'Converge',drm:false},
  {key:'converge-myx',label:'MYX Philippines',group:'Converge',drm:false},
  {key:'converge-thrill',label:'THRILL',group:'Converge',drm:false},
  {key:'converge-cinemo',label:'Cinemo!',group:'Converge',drm:false},
  {key:'converge-kix',label:'KIX',group:'Converge',drm:false},
  {key:'converge-metro-channel',label:'Metro Channel',group:'Converge',drm:false},
  {key:'converge-cinema-one',label:'Cinema One',group:'Converge',drm:false},
  {key:'converge-kapamilya',label:'Kapamilya Channel HD',group:'Converge',drm:false},
  {key:'converge-tap-movies',label:'Tap Movies',group:'Converge',drm:false},
  {key:'converge-tap-action-flix',label:'Tap Action Flix',group:'Converge',drm:false},
  {key:'converge-cltv36',label:'CLTV 36',group:'Converge',drm:false},
  {key:'converge-radio-maria',label:'Radio Maria',group:'Converge',drm:false},
  {key:'converge-xingkong',label:'Xingkong',group:'Converge',drm:false},
  {key:'converge-knowledge-channel',label:'Knowledge Channel',group:'Converge',drm:false},
  {key:'converge-al-jazeera',label:'Al Jazeera',group:'Converge',drm:false},
  {key:'converge-edge-sports',label:'Edge Sports',group:'Converge',drm:false},
  {key:'converge-kbs-world',label:'KBS World',group:'Converge',drm:false},
  
  {key:'HBO HITS',label:'HBO HITS',group:'International',drm:true},
  {key:'HBO Family',label:'HBO Family',group:'International',drm:true},
  {key:'History',label:'History',group:'International',drm:true},
  {key:'HBO Signature',label:'HBO Signature',group:'International',drm:true},
  {key:'Hits Now',label:'Hits Now',group:'International',drm:true},
  {key:'Cartoon Network',label:'Cartoon Network',group:'International',drm:true},
  {key:'Animal Planet',label:'Animal Planet',group:'International',drm:true},
  {key:'Cinemax',label:'Cinemax',group:'International',drm:true},
  {key:'BBC Earth',label:'BBC Earth',group:'International',drm:true},
  {key:'Nickelodeon',label:'Nickelodeon',group:'International',drm:true},
  {key:'Nick Jr.',label:'Nick Jr.',group:'International',drm:true},
  {key:'ANC Global',label:'ANC Global',group:'International',drm:true},
  {key:'A3 Series',label:'A3 Series',group:'International',drm:true},
  {key:'AMC',label:'AMC',group:'International',drm:true},
  {key:'AMC Break',label:'AMC Break',group:'International',drm:true},
  {key:'AXN',label:'AXN',group:'International',drm:true},
  {key:'AXN Movie',label:'AXN Movie',group:'International',drm:true},
  {key:'Comedy Central',label:'Comedy Central',group:'International',drm:true},
  {key:'hls-clear',label:'HLS Clear',group:'Test',drm:false},
  {key:'dash-widevine',label:'Widevine Test',group:'Test',drm:true},
  {key:'dash-playready',label:'PlayReady Test',group:'Test',drm:true},
];

const GRP_COL={'Philippines':'rgba(168,148,255,0.12)','International':'rgba(255,200,60,0.10)','Test':'rgba(72,218,158,0.10)'};
const GRP_TXT={'Philippines':'rgba(168,148,255,0.95)','International':'rgba(240,190,50,0.95)','Test':'rgba(72,218,158,0.95)'};

(function buildNav(){
  const scroll=document.getElementById('nav-scroll');
  const qc=document.getElementById('quick-channels');
  let lastGroup='';
  CHANNELS.forEach((ch,i)=>{
    if(ch.group!==lastGroup){
      lastGroup=ch.group;
      const sec=document.createElement('div');
      sec.className='nav-section-label';
      sec.textContent=ch.group;
      scroll.appendChild(sec);
    }
    const initials=ch.label.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
    const item=document.createElement('div');
    item.className='nav-item';
    item.dataset.key=ch.key;
    item.onclick=()=>{loadPreset(ch.key);if(window.innerWidth<=640)closeSidebar();};
    item.innerHTML=
      '<div class="nav-ch-icon">'+initials+'<\/div>'+
      '<div style="flex:1;min-width:0">'+
        '<div class="nav-ch-name">'+ch.label+'<\/div>'+
        '<div class="nav-ch-meta">'+ch.group+'<\/div>'+
      '<\/div>'+
      '<div class="live-dot"><\/div>'+
      '<div class="nav-bars"><div class="nav-bar"><\/div><div class="nav-bar"><\/div><div class="nav-bar"><\/div><\/div>';
    scroll.appendChild(item);
    if(i<9){
      const qitem=document.createElement('div');
      qitem.className='qch-item';
      qitem.dataset.key=ch.key;
      qitem.onclick=()=>loadPreset(ch.key);
      qitem.innerHTML=
        '<span class="qch-num">'+(i+1)+'<\/span>'+
        '<span class="qch-dot"><\/span>'+
        '<span class="qch-name">'+ch.label+'<\/span>'+
        '<span class="qch-group-tag" style="background:'+GRP_COL[ch.group]+';color:'+GRP_TXT[ch.group]+'">'+ch.group.slice(0,2).toUpperCase()+'<\/span>';
      qc.appendChild(qitem);
    }
  });
})();

let _activeTab = 'player';
function mnavSwitch(tab){
  _activeTab = tab;
  document.querySelectorAll('.mnav-btn').forEach(b=>b.classList.remove('active'));
  if(tab==='channels'){
    document.getElementById('mnav-channels').classList.add('active');
  } else if(tab==='list'){
    document.getElementById('mnav-list').classList.add('active');
    openSidebar();
    return;
  } else if(tab==='notif'){
    document.getElementById('mnav-notif').classList.add('active');
    toast('No new notifications');
    setTimeout(()=>{
      document.querySelectorAll('.mnav-btn').forEach(b=>b.classList.remove('active'));
      document.getElementById('mnav-player').classList.add('active');
      _activeTab='player';
    },1500);
    return;
  } else {
    document.getElementById('mnav-player').classList.add('active');
  }
}

function openSidebar(){
  const sidenav = document.getElementById('sidenav');
  const overlay = document.getElementById('drawer-overlay');
  const mnav = document.getElementById('mobile-nav');
  sidenav.classList.add('drawer-open');
  overlay.classList.add('show');
  // Offset overlay so it starts AFTER the sidebar — sidebar taps go through unblocked
  const sideW = sidenav.getBoundingClientRect().width || 252;
  overlay.style.left = sideW + 'px';
  // Hide pill nav so sidebar gets full attention
  if(mnav) mnav.style.display = 'none';
}
function closeSidebar(){
  const sidenav = document.getElementById('sidenav');
  const overlay = document.getElementById('drawer-overlay');
  const mnav = document.getElementById('mobile-nav');
  sidenav.classList.remove('drawer-open');
  overlay.classList.remove('show');
  overlay.style.left = '0';
  // Restore pill nav (only on mobile)
  if(mnav && window.innerWidth <= 640) mnav.style.display = 'flex';
  document.querySelectorAll('.mnav-btn').forEach(b => b.classList.remove('active'));
  const activeId = _activeTab === 'channels'
    ? 'mnav-channels'
    : _activeTab === 'notif'
      ? 'mnav-notif'
      : 'mnav-player';
  const activeBtn = document.getElementById(activeId);
  if (activeBtn) activeBtn.classList.add('active');
}

function setStatus(txt,state=''){
  document.getElementById('status-text').textContent=txt;
  document.getElementById('status-dot').className='status-dot'+(state?' '+state:'');
}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600);}
function showErrHint(v){document.getElementById('error-hint').classList.toggle('show',v);}
function proxied(url){return PROXY_BASE+encodeURIComponent(url);}
function hideOverlay(){document.getElementById('overlay').classList.add('hidden');streamLoaded=true;}

function setActive(key){
  document.querySelectorAll('.nav-item.active').forEach(el=>el.classList.remove('active'));
  document.querySelectorAll('.qch-item.active').forEach(el=>el.classList.remove('active'));
  activeKey=key;
  if(key){
    const nav=document.querySelector('.nav-item[data-key="'+key+'"]');
    if(nav){nav.classList.add('active');nav.scrollIntoView({behavior:'smooth',block:'nearest'});}
    const qch=document.querySelector('.qch-item[data-key="'+key+'"]');
    if(qch)qch.classList.add('active');
    const ch=CHANNELS.find(c=>c.key===key);
    if(ch){
      document.getElementById('topbar-title').textContent=ch.label;
      document.getElementById('topbar-subtitle').textContent=ch.group+' \u00b7 Live';
      document.getElementById('rs-drm').textContent=ch.drm?'Yes':'No';
    }
  }
}

async function loadPreset(key){
  setActive(key);setStatus('Fetching preset\u2026','loading');
  let p;
  try{const r=await fetch('/api/preset/'+encodeURIComponent(key));if(!r.ok)throw new Error('HTTP '+r.status);p=await r.json();}
  catch(e){setStatus('Failed to load preset','error');toast('Error: '+e.message);return;}
  window._currentPreset=p;toast('\u25b6\u2002'+p.label);
  loadStreamDirect(p);
}
async function loadStreamDirect(p){showErrHint(false);await stopStream(true);loadShakaDirect(p);}

async function loadShakaDirect(p){
  setStatus('Initializing\u2026','loading');
  if(typeof console.debug!=='function')console.debug=()=>{};
  shaka.polyfill.installAll();
  if(!shaka.Player.isBrowserSupported()){setStatus('Browser not supported','error');return;}
  const video=document.getElementById('video');
  shakaPlayer=new shaka.Player();
  await shakaPlayer.attach(video);
  shakaPlayer.configure({
    streaming:{bufferingGoal:30,rebufferingGoal:2,bufferBehind:30,retryParameters:{maxAttempts:4,baseDelay:1000,backoffFactor:2,fuzzFactor:0.5}},
    abr:{enabled:true,defaultBandwidthEstimate:1000000,switchInterval:8,bandwidthUpgradeTarget:0.85,bandwidthDowngradeTarget:0.95},
    manifest:{retryParameters:{maxAttempts:4,baseDelay:1000,backoffFactor:2,fuzzFactor:0.5}},
  });
  shakaPlayer.addEventListener('error',e=>onShakaErr(e.detail||e));
  shakaPlayer.addEventListener('buffering',e=>{if(e.buffering)setStatus('Buffering\u2026','loading');else{setStatus('Playing','ready');hideOverlay();}});
  shakaPlayer.addEventListener('adaptation',()=>{
    const track=shakaPlayer.getVariantTracks().find(t=>t.active);
    if(track){if(track.width&&track.height)updateRes(track.width+'\xd7'+track.height);if(track.bandwidth)updateBitrate(Math.round(track.bandwidth/1000));}
  });
  video.addEventListener('playing',()=>{hideOverlay();setStatus('Playing','ready');});
  const proxyMode=p.proxyMode||'none';
  if(proxyMode!=='none'){
    shakaPlayer.getNetworkingEngine().registerRequestFilter((type,request)=>{
      const MT=shaka.net.NetworkingEngine.RequestType;
      const sp=proxyMode==='all'?[MT.MANIFEST,MT.SEGMENT].includes(type):proxyMode==='segments'?type===MT.SEGMENT:false;
      if(sp)request.uris=request.uris.map(u=>proxied(u));
    });
  }
  if(p.drm){
    if(p.sys==='clearkey'&&p.clearKeys){
      shakaPlayer.configure({drm:{clearKeys:p.clearKeys}});
      if(p.url.includes('.m3u8')){
        shakaPlayer.getNetworkingEngine().registerResponseFilter((type,response)=>{
          if(type===shaka.net.NetworkingEngine.RequestType.KEY){
            const keys=Object.values(p.clearKeys);
            if(keys.length>0){const hex=keys[0];const bytes=new Uint8Array(hex.length/2);for(let i=0;i<bytes.length;i++)bytes[i]=parseInt(hex.substr(i*2,2),16);response.data=bytes.buffer;}
          }
        });
      }
    } else if(p.license){const ks=p.sys==='widevine'?'com.widevine.alpha':'com.microsoft.playready';shakaPlayer.configure({drm:{servers:{[ks]:p.license}}});}
  }
  try{
    await shakaPlayer.load(p.url);
    video.play();hideOverlay();setStatus('Playing','ready');
    updateEngine('Shaka');
    document.getElementById('stat-engine').textContent='Shaka';
    document.getElementById('rs-engine').textContent='Shaka';
    const live=shakaPlayer.isLive()||!isFinite(video.duration)||video.duration>7200;
    initCustomControls(video,live);startShakaStats(live);
  }catch(e){onShakaErr(e);}
}

function updateEngine(e){document.getElementById('stat-engine').textContent=e;document.getElementById('rs-engine').textContent=e;}
function updateRes(r){document.getElementById('stat-res').textContent=r;document.getElementById('rs-res').textContent=r;}
function updateBitrate(kbps){
  document.getElementById('stat-bitrate').textContent=kbps+' kbps';
  document.getElementById('rs-bitrate').textContent=kbps+' kbps';
  document.getElementById('bitrate-fill').style.width=Math.min(kbps/8000*100,100).toFixed(1)+'%';
}
function updateBuf(v){document.getElementById('stat-buf').textContent=v;document.getElementById('rs-buf').textContent=v;}
function fmtTime(sec){
  if(!isFinite(sec)||sec<0)return'0:00';
  const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=Math.floor(sec%60);
  if(h>0)return h+':'+(m<10?'0':'')+m+':'+(s<10?'0':'')+s;
  return m+':'+(s<10?'0':'')+s;
}
function onShakaErr(err){
  const code=err.code||'?',msg=err.message||JSON.stringify(err);
  setStatus('Error ['+code+']: '+msg,'error');
  if(!streamLoaded)document.getElementById('overlay').classList.remove('hidden');
  showErrHint(true);
}

let _vcHideTimer=null;
function showControls(){
  const bar=document.getElementById('vc-bar');if(!bar)return;
  bar.classList.add('controls-visible');clearTimeout(_vcHideTimer);
  const v=document.getElementById('video');
  if(v&&!v.paused)_vcHideTimer=setTimeout(()=>bar.classList.remove('controls-visible'),3000);
}
function cancelHideTimer(){clearTimeout(_vcHideTimer);}
function resetHideTimer(){
  clearTimeout(_vcHideTimer);
  const v=document.getElementById('video');
  if(v&&!v.paused)_vcHideTimer=setTimeout(()=>{const b=document.getElementById('vc-bar');if(b)b.classList.remove('controls-visible');},3000);
}

let _vcLive=false,_vcSeeking=false,_ctrlsBound=false,_touchMoved=false;
function initCustomControls(video,isLive){
  _vcLive=isLive;
  const badge=document.getElementById('vc-live-badge');
  const seek=document.getElementById('vc-seek');
  badge.style.display=isLive?'flex':'none';seek.disabled=isLive;seek.style.cursor=isLive?'default':'pointer';
  if(!_ctrlsBound){
    _ctrlsBound=true;
    const card=document.getElementById('player-card');
    const bar2=document.getElementById('vc-bar');
    card.addEventListener('mousemove',showControls,{passive:true});
    card.addEventListener('mouseenter',showControls,{passive:true});
    card.addEventListener('mouseleave',()=>{clearTimeout(_vcHideTimer);const v=document.getElementById('video');if(v&&!v.paused)_vcHideTimer=setTimeout(()=>document.getElementById('vc-bar').classList.remove('controls-visible'),800);},{passive:true});
    card.addEventListener('touchstart',()=>{_touchMoved=false;},{passive:true});
    card.addEventListener('touchmove',()=>{_touchMoved=true;showControls();},{passive:true});
    card.addEventListener('touchend',()=>{if(!_touchMoved){const b=document.getElementById('vc-bar');if(b.classList.contains('controls-visible')){b.classList.remove('controls-visible');clearTimeout(_vcHideTimer);}else showControls();}},{passive:true});
    bar2.addEventListener('mouseenter',cancelHideTimer,{passive:true});
    bar2.addEventListener('mouseleave',resetHideTimer,{passive:true});
    bar2.addEventListener('touchstart',cancelHideTimer,{passive:true});
    const seekEl=document.getElementById('vc-seek');
    seekEl.addEventListener('input',()=>{_vcSeeking=true;document.getElementById('vc-played').style.width=((seekEl.value/1000)*100).toFixed(2)+'%';cancelHideTimer();});
    seekEl.addEventListener('change',()=>{const v=document.getElementById('video');if(!_vcLive&&v&&isFinite(v.duration))v.currentTime=(seekEl.value/1000)*v.duration;_vcSeeking=false;resetHideTimer();});
  }
  video.addEventListener('play',()=>{const btn=document.getElementById('vc-play');if(btn)btn.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/><\/svg>';document.getElementById('vc-bar').classList.remove('paused');showControls();});
  video.addEventListener('pause',()=>{const btn=document.getElementById('vc-play');if(btn)btn.innerHTML='<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/><\/svg>';document.getElementById('vc-bar').classList.add('paused');clearTimeout(_vcHideTimer);});
  const volEl=document.getElementById('vc-vol');if(volEl)volEl.value=Math.round(video.volume*100);
}

function vcUpdateProgress(){
  const video=document.getElementById('video');if(!video||_vcSeeking)return;
  const dur=video.duration;
  const played=document.getElementById('vc-played');
  const buf=document.getElementById('vc-buffered');
  const seek=document.getElementById('vc-seek');
  const timeEl=document.getElementById('vc-time');
  if(_vcLive||!isFinite(dur)||dur>7200){
    const bufAhead=video.buffered.length>0?(video.buffered.end(video.buffered.length-1)-video.currentTime):0;
    timeEl.textContent=bufAhead>0?'+'+bufAhead.toFixed(1)+'s':'';
    played.style.width='100%';buf.style.width='100%';seek.value=1000;
  } else {
    const pos=video.currentTime;const frac=dur>0?pos/dur:0;
    played.style.width=(frac*100).toFixed(2)+'%';seek.value=Math.round(frac*1000);
    let bufEnd=0;for(let i=0;i<video.buffered.length;i++)if(video.buffered.end(i)>bufEnd)bufEnd=video.buffered.end(i);
    buf.style.width=dur>0?((bufEnd/dur)*100).toFixed(2)+'%':'0%';
    timeEl.textContent=fmtTime(pos)+' / '+fmtTime(dur);
  }
}
function vcTogglePlay(){const v=document.getElementById('video');if(v.paused)v.play();else v.pause();}
function vcToggleMute(){
  const v=document.getElementById('video');v.muted=!v.muted;
  const path=document.querySelector('#vc-mute-svg path');
  if(path)path.setAttribute('d',v.muted
    ?'M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z'
    :'M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z');
}
function vcSetVol(v){document.getElementById('video').volume=v/100;}
function vcFullscreen(){
  if(document.fullscreenElement||document.webkitFullscreenElement){if(document.exitFullscreen)document.exitFullscreen();else if(document.webkitExitFullscreen)document.webkitExitFullscreen();}
  else{const el=document.documentElement;if(el.requestFullscreen)el.requestFullscreen();else if(el.webkitRequestFullscreen)el.webkitRequestFullscreen();}
}
document.addEventListener('fullscreenchange',onFsChange);
document.addEventListener('webkitfullscreenchange',onFsChange);
function onFsChange(){
  const isFs=!!(document.fullscreenElement||document.webkitFullscreenElement);
  const card=document.getElementById('player-card');
  const svg=document.getElementById('vc-fs-svg');
  if(svg)svg.querySelector('path').setAttribute('d',isFs?'M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z':'M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z');
  if(isFs){
    card.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:9999;border-radius:0;aspect-ratio:unset;border:none;background:#000;';
    document.getElementById('mobile-nav').style.display='none';
    try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{});}catch(e){}
    showControls();
  } else {
    card.style.cssText='';
    if(window.innerWidth<=640)document.getElementById('mobile-nav').style.display='flex';
    try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock();}catch(e){}
  }
}

function startShakaStats(isLive){
  statsInterval=setInterval(()=>{
    if(!shakaPlayer)return;
    const s=shakaPlayer.getStats(),v=document.getElementById('video');
    if(s.width&&s.height)updateRes(s.width+'\xd7'+s.height);
    if(s.streamBandwidth)updateBitrate(Math.round(s.streamBandwidth/1000));
    vcUpdateProgress();
    if(isLive){const bufAhead=v.buffered.length>0?(v.buffered.end(v.buffered.length-1)-v.currentTime):0;updateBuf(bufAhead>0?'\u25cf LIVE +'+bufAhead.toFixed(1)+'s':'\u25cf LIVE');}
    else updateBuf(fmtTime(v.currentTime)+' / '+fmtTime(v.duration));
  },1000);
}

async function stopStream(keepActive){
  clearInterval(statsInterval);streamLoaded=false;clearTimeout(_vcHideTimer);_ctrlsBound=false;
  if(shakaPlayer){
    await shakaPlayer.destroy();shakaPlayer=null;
    const v=document.getElementById('video');v.src='';v.load();
    document.getElementById('overlay').classList.remove('hidden');
    _vcLive=false;_vcSeeking=false;
    const bar=document.getElementById('vc-bar');if(bar)bar.classList.remove('paused','controls-visible');
    const badge=document.getElementById('vc-live-badge');if(badge)badge.style.display='none';
    const played=document.getElementById('vc-played');if(played)played.style.width='0%';
    const bufEl=document.getElementById('vc-buffered');if(bufEl)bufEl.style.width='0%';
    const seek=document.getElementById('vc-seek');if(seek){seek.value=0;seek.disabled=false;}
    const timeEl=document.getElementById('vc-time');if(timeEl)timeEl.textContent='--:--';
    const playBtn=document.getElementById('vc-play');if(playBtn)playBtn.innerHTML='<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/><\/svg>';
    const fsSvg=document.getElementById('vc-fs-svg');if(fsSvg)fsSvg.querySelector('path').setAttribute('d','M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z');
  }
  ['stat-res','stat-bitrate','stat-engine','stat-buf'].forEach(id=>document.getElementById(id).textContent='\u2014');
  ['rs-res','rs-engine','rs-buf','rs-bitrate'].forEach(id=>document.getElementById(id).textContent='\u2014');
  document.getElementById('bitrate-fill').style.width='0%';
  if(!keepActive){document.getElementById('topbar-title').textContent='StreamVault';document.getElementById('topbar-subtitle').textContent='Select a channel to begin';setActive(null);}
  setStatus('Idle \u2014 no stream loaded','');
}
<\/script>
</body>
</html>`;

const FORWARD_HEADERS=['content-type','content-length','cache-control','last-modified','etag','accept-ranges','content-range'];
const BASE_UPSTREAM_HEADERS={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36','Accept':'*/*','Accept-Language':'en-US,en;q=0.9'};
const HTTP_ONLY_SERVERS=['136.239.158.10','136.239.159.20','136.239.173.10','136.239.158.18','136.239.173.26','136.158.97.2','161.49.17.2','136.239.173.3','136.239.159.18','136.239.158.30','136.239.173.2'];
const REFERER_MAP=[
  {pattern:['mediaquest','tv5'],referer:'https://www.tv5.com.ph/',origin:'https://www.tv5.com.ph'},
  {pattern:['abs-cbn','kapamilya'],referer:'https://www.abs-cbn.com/',origin:'https://www.abs-cbn.com'},
  {pattern:['gmanews','gmanetwork'],referer:'https://www.gmanetwork.com/',origin:'https://www.gmanetwork.com'},
  {pattern:['onenews'],referer:'https://www.onenews.ph/',origin:'https://www.onenews.ph'},
  {pattern:['cnnphilippines'],referer:'https://www.cnnphilippines.com/',origin:'https://www.cnnphilippines.com'},
  {pattern:['a2znetwork'],referer:'https://www.a2znetwork.ph/',origin:'https://www.a2znetwork.ph'},
];
function corsHeaders(req){const origin=req.headers.get('Origin')||'*';return{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, OPTIONS','Access-Control-Allow-Headers':'Range, Content-Type','Access-Control-Expose-Headers':'Content-Length, Content-Range, Accept-Ranges','Access-Control-Max-Age':'86400'};}
async function handleProxy(request){
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:corsHeaders(request)});
  const url=new URL(request.url);const targetEncoded=url.searchParams.get('url');
  if(!targetEncoded)return new Response('Missing ?url=',{status:400,headers:corsHeaders(request)});
  let targetUrl;try{targetUrl=new URL(decodeURIComponent(targetEncoded));}catch{return new Response('Invalid URL',{status:400,headers:corsHeaders(request)});}
  if(!['http:','https:'].includes(targetUrl.protocol))return new Response('Only http/https allowed',{status:400,headers:corsHeaders(request)});
  
  // Force HTTP for known HTTP-only servers
  if(HTTP_ONLY_SERVERS.includes(targetUrl.hostname)&&targetUrl.protocol==='https:'){
    targetUrl.protocol='http:';
  }
  
  const headers={...BASE_UPSTREAM_HEADERS};const host=targetUrl.hostname.toLowerCase();
  const match=REFERER_MAP.find(r=>r.pattern.some(p=>host.includes(p)));if(match){headers['Referer']=match.referer;headers['Origin']=match.origin;}
  const range=request.headers.get('Range');if(range)headers['Range']=range;
  let upstream;try{upstream=await fetch(targetUrl.toString(),{method:'GET',headers,redirect:'follow'});}catch(err){return new Response('Upstream fetch failed: '+err.message,{status:502,headers:corsHeaders(request)});}
  const resHeaders={...corsHeaders(request)};for(const h of FORWARD_HEADERS){const v=upstream.headers.get(h);if(v)resHeaders[h]=v;}
  return new Response(upstream.body,{status:upstream.status,headers:resHeaders});
}
function handlePresetApi(key){
  const p=SERVER_PRESETS[key];if(!p)return new Response('Not found',{status:404,headers:{'Content-Type':'text/plain'}});
  const out={label:p.label,url:p.url,drm:!!p.drm,sys:p.sys||null,proxyMode:p.proxyMode||'none',clearKeys:(p.sys==='clearkey'&&p.clearKeys)?p.clearKeys:undefined,license:(p.sys&&p.sys!=='clearkey')?p.license:undefined};
  return new Response(JSON.stringify(out),{headers:{'Content-Type':'application/json','Cache-Control':'no-store','Access-Control-Allow-Origin':'self'}});
}
export default{
  async fetch(request){
    const url=new URL(request.url);const path=url.pathname;
    if(path==='/health')return new Response(JSON.stringify({status:'ok',service:'StreamVault Worker'}),{headers:{'Content-Type':'application/json'}});
    if(path.startsWith('/api/preset/')){const key=decodeURIComponent(path.slice('/api/preset/'.length));return handlePresetApi(key);}
    if(path==='/proxy')return handleProxy(request);
    if(request.method==='OPTIONS')return new Response(null,{status:204,headers:corsHeaders(request)});
    return new Response(PLAYER_HTML,{headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}});
  },
};
