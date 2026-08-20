// Logger Utility
const debugConsole = document.getElementById('debug-console');

function logConsole(message, type = 'info') {
  const line = document.createElement('div');
  line.className = `log-line ${type}`;
  
  const timestamp = new Date().toISOString().split('T')[1].slice(0, -1);
  line.textContent = `[${timestamp}] ${message}`;
  
  debugConsole.appendChild(line);
  debugConsole.scrollTop = debugConsole.scrollHeight;
  console.log(`[${type.toUpperCase()}] ${message}`);
}

// Clear Console
document.getElementById('btn-clear-console').addEventListener('click', () => {
  debugConsole.replaceChildren();
  logConsole('Console cleared.', 'system');
});

// Real VdoCipher Test Credentials from curl command
const REAL_MANIFEST = 'https://meta.vdocipher.com/api/manifest/0b91afc8cab44eeea4477e7c4b2f7d30.mpd';
const REAL_LICENSE = 'https://license.vdocipher.com/auth4';
const REAL_TOKEN = 'eyJwbGF5YmFja0luZm8iOiJleUoyYVdSbGIwbGtJam9pTUdJNU1XRm1ZemhqWVdJME5HVmxaV0UwTkRjM1pUZGpOR0l5Wmpka016QWlmUT09Iiwib3RwIjoiMjAxNjAzMTN2ZXJzQVNFMzIzMmdTSkkwZnlhUlRJR0xkMjRWUktEeUxFTDBDQ0E1aGM5dlE4blBhMHM1TGw1byIsImhyZWYiOiJodHRwczovL3d3dy53M3NjaG9vbHMuY29tLyIsInRlY2giOiJ3diIsImNzaWQiOiIyMGJhYmZlZTY2NjE0ZWQyOTVlMTc4MzdkNDMwOGM2MyIsImxpY2Vuc2VSZXF1ZXN0IjoiQ0FFUyt5c1NNQW91Q2hnU0VMOERjMjhZUHdjekFjK01YM3RHbEo5STg4YUptd1lRQVJvUU1QcmNaRkZySkxnb25YUnc0WGswSmhnQklPT3dtOVFHTUJZNGlObUF0Z1JDcVNzS0RYWmtiMk5wY0dobGNpNWpiMjBTRUNWcUl5RWwvVFovZ2paSHByU25NVTRhOENnSmRWK0dFUDRFNmw2SzBpcUVQZ0ZMNWpqV05jMWtidmI4MDBjd05KZk5BdjRCK1FoWUpudGE0MEtIdXBkT1N5UVZrWDlTblhja3lCZGhvZ2FWRWZ2cko3L3VRbGRPK3IwbzFZelNiVzJjeGhBUU81b2xKSTFnUkw5ZWZOdmQ2aER0WXRNRXZlSnU1cXpqUkxXR3pMK1Q5eHhpOGtWRVNoVWI4NXJCZ0hTM3l1RzV1YUVzclM0R3VxK29aMG9jZ0FQQjNpQTRGa0U0ODJFZ2lYQUlkSTBhaXZPZVd4VThZbVpLODRvMFI4OTVJVnFtVDd6Mi9ycGUwZ0tiSTNlTytkMldiT0x5Rit4N2pqOU5QVkNnK2RFM3VNWkdqUjRkZmo5S1lxNnNoT0xqSVdEZVYzbmRUNnNzMWxuRGc1amoxWHY4VTJYVEFnQ0dqRjF5UzQ3QmJ3WUV1dGM2cnpGR0xha2dUbG9nQWVQRjdTV2tIY0cvMFE5aXUrWHFoU1h5NUJsb3ZDSE8xckdqUS9wWEg5U1JwRHI4Z2R0ajJUVm5xaUY3MDlLK21WREg1RktLZVFFZ1dwZlg4UWRoQUJCZXRuRWNQeTh1RW9CVUJGWEtQbkpVdzF6NjBDdkg2ZWxNS1dxTC9oUTd0ejJFWUNieUtuc25RREdJS2ovbE0zQVNpM0sxZUloMGR2YkVTVHRydnNMUHVWL3VYeDQ4OHRrSTVTOU1sSzFKYnN6dzFpcUQ0NkRhTzcrdHFEOU9UWkdtczRCbkRjOU1vQlY2TUF6VWFEVU5RanVnb1dGY0k4NTdzMGlPU2xaOUdjaGF3dHNrOW9ib0JvTWpjWTd3UTNHMnZKUUJ1blEwaEViQmNhcDBuWFJzVWltMFh4SGZsMkZ0eHpUUlZwOUNuZFgxWk1wbHBPMVYzVW5WYzZXTHV1NjZFakppVWFab0RKd2tZNDdOZWZGcmNla2hPRjVla2F4S2NOMHZjRmJ0anAxS0xxYkxOeXpsOGRoOGxweXpXa0NmZHNMcnA4Qi9xb2I1U1lPOWU3MU5oVGVBM2Nrb0ZqcXVSVlpRaEs4d2tLTEdmWVd6YU1wNHVDbWM1YXJudkFJNlJYM2VDci9Dd0NkMmFvWklyV2hLNERQRFliRHFnNGlwUmpJWjc1SG1ZK1FLL0w2d092enJSWWFtSEgzZW5pY21ZcGYxWTdXUDhIWTZLc3g5OVBib1FOcnZmWlAwWHZTaE5EYzBiUTIyUCszdnM3M3hJcmdGU1ZtcjlPNG5TNk0vNUpHcngxd3o0KzFEWk9MUm5odmliZ3ZIZ2ViRVpJNmh2N2Ezak5ma3pIbU1WT1Naa0JmMmpadWlPL3d6aDZZdEFNRG9CVHkvNHVRUCszNHZNNk1HQUNhcEgrbnlGai83UE53RCtLUVNIdmJiOU52ZSsrV2V4dnlwVmwwNnhiMlVBVmwrbEQxVDR6ZEJyeTRNRS9FQmtZUjBTcEpxbndJelNqc0JYN1AyRzZrR2VLaUQ5SXJlM2FsM1hxUFZ6UzdwTnZoUFJYRS9VcFFDbmh5TTJ5Wkt3dCswWVhCRzVtaHNvaVc2VjN1NWQrV1NJR0k5STkrOUJsS2tYZXVya3IxUVkvdFBvVTM0b0FHRWJBY1ovYXBNZUxhZ1JlQTdJYWZTVmlFK0hHZ0JCWWl0ZU1MLzQ3V0hVcU1scHJqU01SbEtxVG9lQUhoVDk1OWJCME9GYWxiR3BnTzBKdWVTQ01HQmlReVA5Q1Q1eGZkRk5mbTdlLzNtYmI3bEo5enRnTUhYcVhKbThpV2t5eFFXc1k1WFNmVDgyaHE4RFlZQWJrZnJsNVJlMWlvdE5raEkrMXFkSnVjamJIQjBnRHdZSThOdlVhRVBqYnNvdzdCY2pNUFVzcTNKZFlRNWw2aVdsOWtkSzNOY1lJYXM2S0xNOHh3TWhMcHR0R1JvUkhZRGdDTTZPLzdMb2l0N3lkQmlWT0JQeFg5TUVKK2NpQmZWNXYyT09NWjJudHh1OFNTMGExcC9kUlpZOUFqL1ZvL2ZTNlVBS2tPVytkYUF1cVhJZ0UyVVJ1cjFpaHRnTU9nbDBVR0pxN1dsdno3YmhsQXZwNjhzbzFBbnFGM2ZuTTBycTF1dUwxbHkwazhWV3VMZ01BajFHei9wSExRK1lIQjVUdkFaV01KcXA1ditYcFJCemZuc1E3bW1oamtLTHAvWWxjdDdvbmFvQVhSdU9DZUl3UHJGZW1qSnFkU2x0amkwUEtVdG81VENpbEpxMnJZczB0MVFMR1ZINTQrR0hMbjZqWU9sS0Z6UVBVQS9HY0loZXlCRnVIcUt0NW1XUzVaOG1uZ2puWldsUVNzMTlxcjBuVVl3WXpSZk9ablZzcUhrTDhMUXpnRlZIQ3d5aWhCWThZcERpdkU2a2dOcE03VlVOYkRBcDUrWjRZZnVKN2VhU05qTUorU1IvbkRrTHRZd0lhcUJhU2FTS2VJTzhVV1BabHhVQklzcmVBOFBjVWova2htZ3l0czhXZTEvZXMyTmhoYjdacXlmU05JTm5BQXVrcjF3YUF4Y1AwUWhKQ21DMnlPWU02TFF6RWowSmlzSDR3dFQ1UTIybVpoViszR3RwUXR0eWhDb3RYL1Q0Y1J1WUJHRWdHMjFsUGJjQ2lPSXpZRXpKM2hLUlFEUVYzV3FjZXlKVUt1bnI0MkNNMzlvR1FRd1NoYS9oQk50b21PNGEvWGo4WXZHaFB5VXRyZlNjTkxSeTFmUTJLTkQ5WU5yQmtKY1NST0NqRDJPNDM1NkZNTHF1VDdKZnFHS0xVWnZzSkhmNFZid2pwWlIrbnFJUmZpbllMdi81dW5KTFR4VFBMd3Rna1JnMWdmVThOZEtqeE8wazluUzFXcFEvYUQzVExpcXl5VXIrUkJmRHMyTjFUUFRXYUJpUTJSeEJhU2hiUERYRVk4SXo4NVFCYjEyNklKYzJmRWdMaTd3d2FrK0xUcWNmTU1mc0FVeWZINXhORjJOZWJNT04rRSszRE4wWjQzLzVYRFFaUU9mRjZXUndKQU1QR1I1d0V5S3U0QkRpYjczcG5CbnVnUm1sYWpHRGpnMzZNeEl3dnJhSDlNNEpxTzJOcy84Y0dOaXZMNUpBK0dJYVpWVVlkY1VHQUttT3dyVEtSNVZrSjhmSE1rTVJBZUloYXRqK0NWSDBLZ0JBaTZ3TmVSV01tMk53cDVXekQyeThrRVhhV0JaeEo4K29adTRxKy9KUjArbFE0MzlrdEhTT1VFY2YwL0NYMHkzYXBFRFhGL0dqYW44QXVyd2MxSjRHWlExbXVKb0lKS2plMmJrSDRpSWFsNXMrTW5ralBOQWxSckZacm1BK3BCaWc2NTVHNzBtaGIwbU9ORVNTUG44YmtyUTNDMTE3Y2ViMHRsSFNraTlMWWRzN3l6bmJMSUNLTkJYT2lpcm5nbmdrZStIVHVyWkJ1VDRWWWE3ZUFaWWlkTlhiMlpuM3M4dlloNDJ5dnJXVHh4TTlKSzFXdFp0SVliVk9TdHkzbEZ0cEd3dHQrVGlUUTY0amczWGp2akpCTGFZZCsyVVdDbE9ZSE9nVkF2RTBOdFh6VFNEdmRDdFFQblBwaldhVXQzQkwxbEp0eEZ2UUIvTDdXcVMzTzFqY0FFVnI2MjVVUmRZRWowTU5Ic0QrVzhIU2RhZmc5cDhZWk1wYlcxZmFnbkxjMmxWRDQrajJMdXlmMVVtWVg0YnpqUGJOY0N5b0V6b0pNRGdRZm1ySlIyZm1yQ0orTFB5WWdSWERuQjlZcWhXZjRqR0wxcTh2THV1SU5GZVVuc0xUQ0NjcUZUWEpnbzNaQStDN3pDVWxjdWRRTmNHRnJRNHZNTEwzUldkR2Y5UlNyRkpnOG5JQm1PZHVuU1A0V0tIMi9zWUR5end2WEc4dzlLMmhYRlBzZExwZmR5YW1PNEo1M21DdmdMUEpkeXRjUW9rM0ZNTnpubjY2d05HU0h3MFdmbFBVVGp6bnFIS3FKSjhRZkFreS8xeTRLQjRvNDFsbGVQSTBOZFVVdWFEMFR6OTVTQWpvQzhSbFVrVDYyeUVJUm00dzVUL1hvdmNzLzVtNFI0MWVMOUFxNTc4d2hpeHpTaDJFaWEzM0pwOFU3bmRjSDhiY2NjSUVwWklBVFBIK09pZTBBV2RKM1dTQkVDMWF3eVowRjBDb3Q4Q2N6V1ZLVW80emRlWEdSMXB6ZElpWkdYYTV1T0Z5Z2dqUVZnSDI2SHZqQ1YrTHdPVnVCMllNc3JsR0R3YkpPYjNMangxL0I2cnp4Mk1RTUVGVUJKeWJFMlE0VFVzSDNrcXRkR3kvTU55WkZKY1RXS08vamZ6TVlyMGJIY3phaEx5VzNiYk9EcjNRK0Vaak16OEd3Z3VnVGF5eC9JeWovczhCaVpMd2l2T0FPaEFQT0JqTnVLckhYYnZ5RG1pZGZhbmFGenFTcjZNT0JHdjcvNHN4R05nUmZaMVE2Rmt1MGhacnZudWo0aHpaMFpiY3YxYmZsdUQ3dW04UkF0Y2lxM0RHU08zekNRTEd4UTdtcFJhTjFkU1J5MXdXOHo0RUFWNkNDTVBMdlhRV1BBMWJwd2tid3gxajB3Njg0dmlQMXorUUN0OWxZbEtGN05JQjFuUEJHUFpYNDRtblMzSHJWd09ZNFVTTXF6OGtmSnJMZDBJdTlNL1ExOUxKdW5nUmEwWmJKSnBDVG4xV1VQQXhSVlFhVzZraGtxbXBJQXZiNFpQc0NQSUFJVGlRQ2JneFpFbVFwV29MZ05IMFFqZlpyK21YbG5aVEw2SFgwR21aR1dxeFUvVkZybm14MjU2WVFDYVpJYlRFMVlDOFBFTHYxTWdLckdJZnE0bzJVd25zWmdaaDMrVUhENXpmYWtsaVZ5QVQ2TWNUQlZqVFR1ZXFzekt0TENDZ3FvWHRqLzZPTGw4SXE5NnA4U0ROV3grWjEvK3J5cW1senAyYklGeUpnbEdoUk1hZzhDTndOdVdzMXpmbSs5ZklnbTkvM0NpeFVsUENTdHZGanM3cUtqQWh2c05MTWxENU1vTjhGUlBBRUdBKzBzMGlNUUNDK3M1Z2VjSlFHQ3hVNVhVSGUwVW56RjA4d0VVSERQelJuMmxuSEtDMWwrcU9VTmV1ZGRQN2tENUlHT01ya2YrOUxoa2pDV0NTeWw5cDRzanJvYmVDUzF0dlJpRTRNSEt6YW9vZm50L3RZdUduZk9rOEhHU1AraWwycGpEbUF4SFFFWlUxVlJaNjZxbmFOVUFkYXN5VG0xOFppeDlhREloS3pxUGtzRUlJSHhDSjVpekdndFp5VW9FeUhIMWRBTk9yMlBYWXNmU2VoTzRBdWlXZlFyQXI3R21rbFdaM2ozbjlNWkNlaktKWmFOVWU4Ykw2Qm9xdmlydjhVTkNiZkpTamVFa1d1eGdKWVJHKzFMdm9FeFFEbXI4SXhTM1VVbWF4S3lTck5lZElSZnh6SUFqZm95TFYzYXpHMWE0YkdrMGlxRERGUUx0REVDckNCS0lER3lCM2gydUpxWFRMS25GY1UvSThCSlQyQmluU1pkd3NGSGFLTnRwNDJFZHI1aHRhUGswRHV4bTRkRlJBQUJiWERJbTd3WkwveWJGTkhtRUZraHJxTk81MHZXeGNPVFVrVFFFbHJTa0k0L1RvTjh4a25SemMrQ0YrbTNLb1VtRW55RzNHL2Q4bTBsalI4WDFEaVJPWmVTdEVLTEY3REtmc3duTFZXMDRaYlY5STB2c1oyZitMRzhpR0t2a0ozcElxQ1dxaFBsSzhoUVc1YkFYV1RRVElWMGdjYjEwQlp4Zm9lWURLaE5mTkNkMGxXc0tQMTBldkZzb05Hb2RqYm5CbEduaVhpWDVORW1ENHIzbXpiY0EvWE9Yb0hzOWZVNldnUVJDd0ZyekgyTmlaa2JQZjN6WGJkTk5GdDQvaW5EdVVxVVlTczA1OXNXZ1UzU0szYVJDVlJjWHRVbDVHRG9IbnNJVVpTVGhLa3dqWVdkWU5IcXpZenlmdmpieFFEMlQ2NEdlUXk1bE1nUGdJendHaExnZnlVenZhc2F5NkhyMHU2bWhJcU5iTGFRQ1AxVVQ5a2Fyd1BZNndYQ0dDZE9pbDl3akhCUEg3RXI4bEZSRk85eGkyYmt2Z2huNXN4d0ZPUi9pVFFEeElXcjJiMFE0Q3RTYjBadGNvd0NVMXpheTMwQ0hiTVc4dklJQ0hFSTF5bVpxMmdPczZlajhrTVVicSsvY2k4MlhwYVdSNkV6Umh3UXRwVmd2R1orSGRkTkRmWk1CK3JPb3ZDcDhYclFpSzNRc2ZQSjRpSEtmZ0xIL3QrMmJidjd0RitlcHNqZlFURFlyNGZpR3E0ZW8rVVpnUjR4eWtMNzBGNm03Mmc4OFlISnJiYzduM3JIUCtHeW9tMEI1VXdGVy96T2hLNFBuQzZBL05DbDIrbHhHMlIyWmlIYllFdS9QeEpVaTI1VWZUZzkwdHZTendJNEVtZ2pVaTlVbzhyWll4QnkrMitUZUdTVFBJa2w3MGVES21sZUsxU3RiZXlnVjBjbjRHcjlSYi94MW1FSmRFZEd5dU51aHJwdG9PK2pXREFRZ1o0dXphc1ozMGxoZEdERWd0NDBtSEhqN3dKbUtTdkhySGdxWEY0bnVndXlVeTJ4NHVyeHJNRk1IWnVkc2ZkNU96UFhCUjNNdUpGRzJSNjF6RFdTeHovbXpDbkFwRVJrTVp6NWlSMXJMLythbE1PdmR1RGszckRuREwyUVpXRnMrRnd0b240TGJveStZaEJnaXhkYVhKZVlZb2FIcFB0anJzaXExcy93WXdGcU1oMFJhTzBYYTByZFRwbWVOaHc0S3cwMElmaXJBcmd2bzdmU0U4UTY0VDBHcDlGVXdHaHdieVpWV2t4OEN3T1ZHMGJJajBtWk1Mb1pIam9RZkRVbkZYZXVoRWEyV0N6b2pwZmdoN04vc2dneXdCanN4Y2VmdXdTYkVqL2t3cFJpRXZUdy9OMDNFRzBoOVZQbDFXcVJYY3ltcis1RHh6RFVuVXdiS2M0Zm9Fbm1ZQnhZLzBiQ2ZLRC8yR1J2RXA3OUFMWWh6djA2SktFem5aaXdoUncyZ2lPem9UL1ZCYlg5OUtBY0M4QnFGMnZUVDVoZHhhcUhwMXFmK2FEUE0xWEh5MWdZUFlpMHIzUHRrVEdWWEl5V2psRmRsYUhpM0N4MzA5aUxoTDQrSlFoVHV5cVJGWEFwa1lYcU1VNXRiSlhxajdYYWhEUXNuQUwzTFNHQ1BuWEpoRjZFMXJ4aXJRTkcrVUhqQVRRb2QrR2VUWFpsZzNSM2xuNUZzbDMrNjNla1Q3SjdkMUsrd0ZTa0tnWmFPUTRIR0x6MnBrNUtiZk85U0RIelRrU2JUZktsbXNEd0lSWmhWMnhSb21vL3hpS1gyMlRObldKblRrODl3MzVicXJBa2VhZG9ob1dxOGM5MFEvV1NXNlVKOWt6aWhkS0tqZkFrbkJ5bmxvOHVyRW1qQmxxM0R4aTN5ditCbURHUUVHRS9iczQxajl0S1VVN0RLRDFONW1JdlBvSm9ZcEc0QWxpQ1NBcGJzTmkyRmFwZURvSVIxWk1IRnowZFhKZmI0MzV4OEF3ditBczE4cXNGTXZNcVg4a3hvb24yeEd6WXUzd0ZtMUpRNEZwcjJrc0c2M3Jmb3pydXAvU1IzTGVNQmxxb1o5WlNsSm1jNzZvQVMyMXJQNGdXdFlCOXA4bkc1WitGWWxQdzRPRTJhZzVxcTZzd0N2Q0Rnd09CVmpubnhNZ3gxS1NnRitiMEtwZk5iRmpvWVp5OHRWTWNtdkFDSDJhdGRMdjAwaExqQ2gvUFc2VzhnZmc0RTZlMlhPdTQ5d3VtRmN1WjRXa2NtTXI1eTBlU0FBOHN3OHRTM2JaNjZwVXN4ckZVZkpDWUJkUFJmcFE0VE85UTFLMnY1MTNVUTNKa0NlQkc5K28yQ1U5ZStaTkJWK3hVbkFLTlZDNFFKanVnZ3JSclZMUkcyVFVxYkYxMnQrRVd1OC94eWtnNWFjQTlSUVpua1d4K0gxU1NTRkY2TGwzL2pCaWVjazhPRVk2Wlphb3JQbWR1dk9sbXY3WjF1WExhRERwL0YxcWZWelZtcnYwVVR1YXQ0TjZFTHVyY0ZONk9GRkhKV2htUU5RRkhYQlZTRU9UTVRPclI2RkdOTTBteHdZYytuYkVvRms4WXdhRE9IMXVyQmxRcU5PZmMrMnRZaWUyTTJQdXN5WStnUzg0ZFF4ajNCQWVwYW1vVkhvMU9OQmU5aTJvTktnNGdJcEtMRzNkdG1pSm9GNFJzQzZWbzRHTTllRjNVcGlLamNUYTFpak5Pb0pFY2hPSmVzenM0eTJ5OEdvUUp3U1F1QnN2RG1teGVJMnIvQ2VDR3Juc0l2MnZWQVNsOGpET2QrdDJNZDJLMUhEQ3k0N2JQRHZLV1hOejdCbjYxM1lHM1lucnVvMlZEWW0wbThpRGlYRUpWaWNsQVAwRzNzTi9vZ2RaeDZRNE9KYUlreDBBdGZhdzE4TUYxMFUyam56NWUyZ2FCeXVTbXZIVHdpZit4N1RBaHVWa2hqR29KVkRweHZrUnlWVThadUh0V21SbVlaK2NlUFpDRG9iQ3pnUlhyeGNxSHJ1UDN5WWs3WWlGVzhIWmo3MlFrb1F3Y0pvOWlkRWNBS3QwUHpiL3E3eEd1V3NuQ3h5NXQ2Mkd6bEJ5TEQ5RWl1aUwwd0dvRmppSll6UUJsUkw0bGVLVDRYTktjSGNOUnNETzZqSUFRYXZWMDF3eFpTQzVVSW9LUUszczJydkYyNlM3Yms1akVXUkp3NE1LVGhoYWx5K042SjBOSmVjZHJLSmhrTXpoYm5IdnBtQ1JWTGtndFIwOEpvNVNqV01tRU91UVduazNYZTRINDArOEFQWjhIVFllUVBLVUlsajFYUjJLM2pkZTNPQnZXd2lDTEg4TVNWNkxVTFpYQ2JzMEgwRnJVcURKMENrb0Q5MnVDekkrbGJLMWl5Tm5rUGZSempFNHVtcGl6MFU1cDlkU1Q0elhySThZbEROdFVHWklweU94bVBTczJJTzg1NFdIUjdwaFNLeEQ3NmdlODNkMkpUZDdoS1BSamYzeGdVblZ3WXpGVmwvN3NycW9LTElBSXkyTzFLRk1nK2ZidnFISEpocHRyc3lxYzJvQklnRTNUbXE0bGZFU0NQdUFPNWhrOTVXbzhwZXNBUTVVbVJxWjBOKzBwbVdXc1lNKzVBUTZRSVJ1ZzNjY2YyandYUjBtd2lFSFpDSGFzdmdZZGFaYUxwTjdMbHhWWXFnQUl2T0NuTjRWd0Rjc2ZST0NDUVdQZ1JZNFN4Sy9rQWVBRy9KdCtWcmhacFl6MnZjWlAwTjF0MHY2b2tjZkRnNUVQRDJNMUVxdU1Ddmk1Y2dDaTZ2VnZEbi9iMFdWZXZEaXFlTHRTM0lIVkpia3FGL21IQUNvZWtkN252NG5jOGU2YWpnL3JRamxxYytxRVhsMGUzODljRVdwQ1BpT3BxY0w1Q1NSVjNSRGVhTEZzTURmeTNhQVlTVzVDU0g4V09SNElYZ3RiK3NUbFRUVVN6ampkZFhMNlVOYzlCdTl0MWgyRndNS0dIcmY0SW1OM2MzSW5QQVc4eUZuejJiTHZubHNBa241ZXJpbGlxWWIyaFZjaGxTMkFGYkI2MjllMWZLNnVUc3B3ZW11MlJxMEhuVzlWeUs1WGlsQzBTS0pHZXc5bmVlVXdjcXE1L1Z4YUJLRVJqLzl6NFNnczBMakV3TGpNd05UQXVNQnFBQVNHR0xzVjlSQmU1SGJMdHBlakhnc3U5V1RjTTFiR1VNK3BzemhRUG4vN2NuRG44bHM5UUxBUTdVdWZHMUpwYnl3Vy9BYWVqLzZiNjVENFNKNkM1M0FvenJtY3VUa01MaDRLSGNMT3ZWM3BoYlM1aUpSL1h3M0U4WWhWOGZ0QWZvejFLY3N0U2VBY1JhdTVlR3lENVNPNEtXd3BxNXJKcWpGRW8wcnFBdUdyS1NoUUFBQUFCQUFBQUZBQUZBQkJHd0N5SXdjOUVKdz09IiwibWV0YTEiOiJvNWxMN2YifQ==';

// Prepopulate UI Fields with VdoCipher credentials
function prepopulateFields() {
  document.getElementById('manifest-url').value = REAL_MANIFEST;
  document.getElementById('license-url').value = REAL_LICENSE;
  document.getElementById('asset-id').value = '';
  document.getElementById('access-token').value = REAL_TOKEN;
}

// Clear Console
document.getElementById('btn-clear-console').addEventListener('click', () => {
  debugConsole.replaceChildren();
  logConsole('Console cleared.', 'system');
});

// Mock Data Prepopulation Button Action
document.getElementById('btn-prepopulate').addEventListener('click', () => {
  prepopulateFields();
  logConsole('Real VdoCipher test configurations prepopulated successfully.', 'success');
});

// Shaka Player Instance
let player = null;

async function initApp() {
  // Install built-in polyfills to patch browser incompatibilities
  shaka.polyfill.installAll();

  // Populate default values on load
  prepopulateFields();

  // Check if browser is supported by Shaka Player
  if (shaka.Player.isBrowserSupported()) {
    logConsole('Shaka Player is fully supported in this browser.', 'success');
  } else {
    logConsole('Browser not supported by Shaka Player!', 'error');
  }
}

// Get Selected Radio Value
function getSelectedTestCase() {
  const radios = document.getElementsByName('test-case');
  for (const radio of radios) {
    if (radio.checked) {
      return radio.value;
    }
  }
  return 'normal';
}

// Run Test & Play
async function runTestAndPlay() {
  const manifestUrl = document.getElementById('manifest-url').value.trim();
  const licenseUrl = document.getElementById('license-url').value.trim();
  const assetId = document.getElementById('asset-id').value.trim();
  const rawToken = document.getElementById('access-token').value.trim();
  // Sanitizer: strip any trailing/leading backslashes, quotes, carets, braces, or non-base64 characters
  const token = rawToken.replace(/^[^a-zA-Z0-9+/=]+|[^a-zA-Z0-9+/=]+$/g, '');
  const testCase = getSelectedTestCase();

  if (!manifestUrl || !licenseUrl) {
    logConsole('Please enter both a Manifest URL and a License URL.', 'error');
    return;
  }

  logConsole(`Initializing new Shaka Player for test run.`, 'system');

  const video = document.getElementById('video-element');

  // If a player already exists, destroy it before creating a new one
  if (player) {
    try {
      await player.destroy();
      logConsole('Previous Shaka Player instance destroyed.', 'system');
    } catch (e) {
      logConsole('Error destroying previous player: ' + e.message, 'error');
    }
  }

  player = new shaka.Player(video);

  // Error listener
  player.addEventListener('error', (event) => {
    const error = event.detail;
    logConsole(`[Player Error] Code: ${error.code}, Category: ${error.category}, Severity: ${error.severity}, Message: ${error.message}`, 'error');
  });

  // Configure DRM
  const drmConfig = {
    servers: {
      'com.widevine.alpha': licenseUrl
    }
  };
  
  player.configure({
    drm: drmConfig
  });

  logConsole(`Widevine DRM configured with license server: ${licenseUrl}`, 'info');

  // Register Request Filter to intercept outgoing network requests
  player.getNetworkingEngine().registerRequestFilter((type, request) => {
    // We only care about DRM license requests
    if (type === shaka.net.NetworkingEngine.RequestType.LICENSE) {
      logConsole(`--- License Request Filter Triggered ---`, 'request-hook');
      logConsole(`JS-side Headers (BEFORE test logic): ${JSON.stringify(request.headers)}`, 'request-hook');

      // 1. Get raw Widevine binary challenge generated by browser CDM
      const rawChallenge = new Uint8Array(request.body);
      
      // 2. Base64 encode the challenge so it can be sent in JSON
      let binary = '';
      const len = rawChallenge.byteLength;
      for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(rawChallenge[i]);
      }
      const base64Challenge = window.btoa(binary);

      // 3. Construct VdoCipher JSON body by modifying the inner token object
      let innerObject = {};
      let parseSuccess = false;
      
      if (token === REAL_TOKEN) {
        logConsole("WARNING: Using the default hardcoded token, which is TRUNCATED (missing 10KB due to chat log limits). You must paste your full token in the input field!", "error");
      }

      if (token) {
        try {
          if (token.trim().startsWith('{')) {
            innerObject = JSON.parse(token);
            parseSuccess = true;
          } else {
            // Attempt base64 decode of the token string
            innerObject = JSON.parse(window.atob(token.trim()));
            parseSuccess = true;
          }
        } catch (e) {
          logConsole("Note: Token is not a JSON/Base64 JSON object. Sending token as raw string.", "warning");
        }
      }

      let payload;
      if (parseSuccess) {
        // VdoCipher expects the licenseRequest to be injected INSIDE the base64-encoded token
        innerObject.licenseRequest = base64Challenge;
        innerObject.tech = 'wv';
        if (!innerObject.href) {
          innerObject.href = window.location.href;
        }
        
        const finalToken = window.btoa(JSON.stringify(innerObject));
        payload = {
          token: finalToken
        };
        logConsole("Embedded DRM challenge inside base64 encoded token object.", "success");
      } else {
        // Fallback if parsing fails
        payload = {
          token: token || "",
          href: window.location.href,
          tech: 'wv',
          licenseRequest: base64Challenge
        };
      }

      // 4. Override request body with JSON string converted back to Uint8Array
      const encoder = new TextEncoder();
      request.body = encoder.encode(JSON.stringify(payload));

      // 5. Configure headers for JSON content and SDK type
      request.headers['Content-Type'] = 'application/json';
      request.headers['vdo-sdk'] = 'VdoWeb/2.6.16';

      // Execute Test Case logic
      switch (testCase) {
        case 'normal':
          logConsole('Case 1: Normal Request. Letting browser control the Origin header.', 'system');
          break;
        case 'whitelisted':
          logConsole('Case 2: Attempting to set Origin to "https://example.com".', 'warning');
          request.headers['Origin'] = 'https://example.com';
          break;
        case 'non-whitelisted':
          logConsole('Case 3: Attempting to set Origin to "https://test.com".', 'warning');
          request.headers['Origin'] = 'https://test.com';
          break;
        case 'remove':
          logConsole('Case 4: Attempting to remove Origin header from JavaScript object.', 'warning');
          if ('Origin' in request.headers) {
            delete request.headers['Origin'];
            logConsole('Deleted "Origin" key from JS headers object.', 'success');
          } else {
            logConsole('Origin header is not present in JS request object (browser sets it dynamically later).', 'info');
          }
          break;
        case 'proxy':
          logConsole('Case 5: Redirecting request to local Node.js backend proxy.', 'success');
          break;
      }

      // IMPORTANT: The browser will NOT let JavaScript set Origin, Referer,
      // User-Agent, or Sec-Fetch-* headers. To send the exact headers you want,
      // the request must be made by the Node server, not the browser. So we
      // ALWAYS route the license request through the local proxy, regardless of
      // which test case is selected. The proxy (server.js) then sends the exact
      // header set to license.vdocipher.com.
      request.uris = ['/api/license-proxy'];
      logConsole('Routing license request through local Node proxy so exact headers are sent to VdoCipher.', 'system');

      // Add VdoCipher tokens/IDs if present in fields
      if (assetId) {
        request.headers['X-VdoCipher-Asset'] = assetId;
        logConsole(`Added header X-VdoCipher-Asset: ${assetId}`, 'info');
      }

      logConsole(`JS-side Headers (AFTER test logic): ${JSON.stringify(request.headers)}`, 'request-hook');
      logConsole(`Note: Check Chrome DevTools -> Network -> headers of this request to see what Chrome actually sent!`, 'warning');
    }
  });

  // Register Response Filter to inspect the license server's reply
  player.getNetworkingEngine().registerResponseFilter((type, response) => {
    if (type === shaka.net.NetworkingEngine.RequestType.LICENSE) {
      logConsole(`--- License Response Filter Triggered ---`, 'success');
      logConsole(`Response Status: ${response.status}`, response.status === 200 ? 'success' : 'error');
      
      if (response.status === 200) {
        try {
          // 1. Decode JSON response body back to string
          const decoder = new TextDecoder('utf-8');
          const responseText = decoder.decode(response.data);
          const jsonResponse = JSON.parse(responseText);
          
          // 2. Read the base64-encoded license field
          const base64License = jsonResponse.license || "";
          
          // Sanitize: strip whitespace/newlines and normalize base64url characters to standard base64
          const cleanedLicense = base64License
            .replace(/[\s\r\n]/g, '')
            .replace(/-/g, '+')
            .replace(/_/g, '/');
          
          // 3. Decode base64 string back to binary array buffer for the browser CDM
          const binaryString = window.atob(cleanedLicense);
          const len = binaryString.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          
          // 4. Overwrite response.data with raw binary challenge response
          response.data = bytes.buffer;
          
          logConsole('License decoded successfully from JSON payload and passed to CDM.', 'success');
        } catch (e) {
          logConsole('Failed to decode VdoCipher JSON license response: ' + e.message, 'error');
        }
      } else {
        logConsole(`License server returned HTTP ${response.status}. Video playback will fail.`, 'error');
      }
    }
  });

  // Load the manifest
  try {
    logConsole(`Loading Manifest URL: ${manifestUrl}`, 'info');
    await player.load(manifestUrl);
    logConsole('Manifest loaded successfully! Attempting playback...', 'success');
  } catch (e) {
    logConsole(`Error loading manifest: Code ${e.code}, Message: ${e.message}`, 'error');
  }
}

// Bind Button
document.getElementById('btn-play').addEventListener('click', runTestAndPlay);

// Run initialization on page load
document.addEventListener('DOMContentLoaded', initApp);
