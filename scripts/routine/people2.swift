// 人物検出（顔・人の姿・手を 3x3 の部分画像でも探す＋画像分類ラベル）。12/11 バッチと同じ。build: swiftc -O people2.swift -o <W>/bin/people2
import Vision
import AppKit
// usage: people2 <listfile> -> path \t facesTiles \t humansTiles \t hands \t topLabels(json-ish)
let lines=try! String(contentsOfFile: CommandLine.arguments[1], encoding:.utf8).split(separator:"\n")
func detect(_ cg:CGImage)->(Int,Int,Int){
  let f=VNDetectFaceRectanglesRequest()
  let h=VNDetectHumanRectanglesRequest(); h.upperBodyOnly=false
  let hp=VNDetectHumanHandPoseRequest(); hp.maximumHandCount=4
  try? VNImageRequestHandler(cgImage:cg,options:[:]).perform([f,h,hp])
  let hands=(hp.results ?? []).filter{$0.confidence>0.5}.count
  return ((f.results ?? []).count,(h.results ?? []).count,hands)
}
for l in lines {
  let p=String(l)
  guard let img=NSImage(contentsOfFile:p), let cg=img.cgImage(forProposedRect:nil,context:nil,hints:nil) else { print("\(p)\tERR"); continue }
  var F=0,H=0,HA=0
  let (a,b,c)=detect(cg); F+=a; H+=b; HA+=c
  let W=cg.width, Hh=cg.height
  // 3x3 overlapping tiles of half size
  for i in 0..<3 { for j in 0..<3 {
    let tw=W/2, th=Hh/2
    let r=CGRect(x: i*(W-tw)/2, y: j*(Hh-th)/2, width: tw, height: th)
    if let t=cg.cropping(to:r) { let (a,b,c)=detect(t); F+=a; H+=b; HA+=c }
  }}
  let cl=VNClassifyImageRequest()
  try? VNImageRequestHandler(cgImage:cg,options:[:]).perform([cl])
  let labs=(cl.results ?? []).filter{$0.confidence>0.05}.prefix(40).map{"\($0.identifier):\(String(format:"%.2f",$0.confidence))"}.joined(separator:",")
  print("\(p)\t\(F)\t\(H)\t\(HA)\t\(labs)")
}
