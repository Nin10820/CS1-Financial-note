STEPS=[50,100,150,200,250,300,350,400,450,500,550,600,700,800,900,950]
NEUTRAL="""slate f8fafc f1f5f9 eaeef5 e2e8f0 d6dee9 cad5e2 acbbcd 90a1b9 798aa3 62748e 53647d 45556c 314158 1d293d 0f172b 020618
gray f9fafb f3f4f6 ecedf0 e5e7eb dbdee3 d1d5dc b5bbc5 99a1af 818998 6a7282 5a6373 4a5565 364153 1e2939 101828 030712
zinc fafafa f4f4f5 ececee e4e4e7 dcdcdf d4d4d8 b9b9c0 9f9fa9 888892 71717b 61616b 52525c 3f3f46 27272a 18181b 09090b
neutral fafafa f5f5f5 ededed e5e5e5 dcdcdc d4d4d4 bababa a1a1a1 8a8a8a 737373 626262 525252 404040 262626 171717 0a0a0a
stone fafaf9 f5f5f4 eeedec e7e5e4 dedcda d6d3d1 beb9b6 a6a09b 8f8883 79716b 68625c 57534d 44403b 292524 1c1917 0c0a09
mauve fafafa f3f1f3 edeaed e7e4e7 dfdadf d7d0d7 bfb7c0 a89ea9 908392 79697b 695a6b 594c5b 463947 2a212c 1d161e 0c090c
olive fbfbf9 f4f4f0 eeeee9 e8e8e3 e0e0d9 d8d8d0 c1c1b6 abab9c 939381 7c7c67 6b6b59 5b5b4b 474739 2b2b22 1d1d16 0c0c09
mist f9fbfb f1f3f3 eaeded e3e7e8 d9dee0 d0d6d8 b6bfc1 9ca8ab 819093 67787c 59686b 4b585b 394447 22292b 161b1d 090b0c
taupe fbfaf9 f3f1f1 eeeaea e8e4e3 e0dbd9 d8d2d0 c1b9b6 aba09c 938681 7c6d67 6b5e59 5b4f4b 473c39 2b2422 1d1816 0c0a09"""
COLOR="""red fef2f2 ffe2e2 ffd6d6 ffc9c9 ffb6b6 ffa2a2 ff8586 ff6467 fd4c50 fb2c36 f11c25 e7000b c10007 9f0712 82181a 460809
orange fff7ed ffedd4 ffe2bd ffd6a7 ffc789 ffb86a ffa244 ff8904 ff7a00 ff6900 fa5a00 f54900 ca3500 9f2d00 7e2a0c 441306
amber fffbeb fef3c6 feeda7 fee685 fedc62 ffd230 ffc620 ffb900 ffaa00 fe9a00 f08500 e17100 bb4d00 973c00 7b3306 461901
yellow fefce8 fef9c2 fef5a5 fff085 ffe85f ffdf20 fed310 fdc700 f7bc00 f0b100 e19c00 d08700 a65f00 894b00 733e0a 432004
lime f7fee7 ecfcca e2fbb2 d8f999 caf778 bbf451 abed36 9ae600 8bda00 7ccf00 6dba00 5ea500 497d00 3c6300 35530e 192e03
green f0fdf4 dcfce7 cbfadb b9f8cf 9cf5bc 7bf1a8 54e88e 05df72 01d461 00c950 00b747 00a63e 008236 016630 0d542b 032e15
emerald ecfdf5 d0fae5 bbf7da a4f4cf 85efc2 5ee9b5 3fdfa4 00d492 00c887 00bc7d 00aa71 009966 007a55 006045 004f3b 002c22
teal f0fdfa cbfbf1 b2f9eb 96f7e4 74f2dc 46ecd5 2fe0c9 00d5be 00c8b2 00bba7 00a898 009689 00786f 005f5a 0b4f4a 022f2e
cyan ecfeff cefafe b9f7fd a2f4fd 80effd 53eafd 37dff7 00d3f2 00c5e7 00b8db 00a5ca 0092b8 007595 005f78 104e64 053345
sky f0f9ff dff2fe ccecfe b8e6fe 98ddff 74d4ff 4ec8ff 00bcff 00b1fa 00a6f4 0095e3 0084d1 0069a8 00598a 024a70 052f4a
blue eff6ff dbeafe cde2ff bedbff a7d0ff 8ec5ff 70b4ff 51a2ff 3d91ff 2b7fff 1d6ffe 155dfc 1447e6 193cb8 1c398e 162456
indigo eef2ff e0e7ff d3ddff c6d2ff b4c3ff a3b3ff 8e9dff 7c86ff 6e74ff 615fff 574efb 4f39f6 432dd7 372aac 312c85 1e1a4d
violet f5f3ff ede9fe e5dfff ddd6ff d0c5ff c4b4ff b49dff a684ff 9a6cff 8e51ff 863dff 7f22fe 7008e7 5d0ec0 4d179a 2f0d68
purple faf5ff f3e8ff eedeff e9d4ff e1c3ff dab2ff ce97ff c27aff b862ff ad46ff a232fd 9810fa 8200db 6e11b0 59168b 3c0366
fuchsia fdf4ff fae8ff f8dcff f6cfff f5bcff f4a8ff f18bff ed6aff e74ffd e12afb d41aec c800de a800b7 8a0194 721378 4b004f
pink fdf2f8 fce7f3 fcdbee fccee8 fdbadf fda5d5 fd86c6 fb64b6 f94ea8 f6339a ee2188 e60076 c6005c a3004c 861043 510424
rose fff1f2 ffe4e6 ffd8dc ffccd3 ffb7c0 ffa1ad ff8496 ff637e ff496b ff2056 f6134b ec003f c70036 a50036 8b0836 4d0218"""
BRAND=[(25,'fdfefb'),(50,'f2faeb'),(100,'e2f4d3'),(200,'c8e9ad'),(300,'a4da7c'),(400,'83c853'),(500,'5fa82f'),(600,'4c8a26'),(700,'3b6922'),(800,'2c481f'),(900,'14270c')]
def fams(s): return [(l.split()[0], l.split()[1:]) for l in s.strip().splitlines()]
NEU=fams(NEUTRAL); COL=fams(COLOR)
assert all(len(v)==16 for _,v in NEU+COL)
