import CoreImage; import AppKit; import Foundation
let u=CommandLine.arguments[1]
let f=CIFilter(name:"CIQRCodeGenerator")!; f.setValue(u.data(using:.utf8),forKey:"inputMessage"); f.setValue("M",forKey:"inputCorrectionLevel")
let im=f.outputImage!; let c=CIContext(); let w=Int(im.extent.width); let cg=c.createCGImage(im,from:im.extent)!
var px=[UInt8](repeating:0,count:w*w); let g=CGContext(data:&px,width:w,height:w,bitsPerComponent:8,bytesPerRow:w,space:CGColorSpaceCreateDeviceGray(),bitmapInfo:0)!; g.draw(cg,in:CGRect(x:0,y:0,width:w,height:w))
var d=""; for y in 0..<w { for x in 0..<w where px[y*w+x]<128 { d+="M\(x) \(y)h1v1h-1z" } }
try! "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \(w) \(w)\" shape-rendering=\"crispEdges\"><path fill=\"#fff\" d=\"M0 0h\(w)v\(w)H0z\"/><path fill=\"#12172A\" d=\"\(d)\"/></svg>".write(toFile:CommandLine.arguments[2],atomically:true,encoding:.utf8)
let big=im.transformed(by:CGAffineTransform(scaleX:10,y:10)); let det=CIDetector(ofType:CIDetectorTypeQRCode,context:nil,options:nil)!
print(w,(det.features(in:big).first as? CIQRCodeFeature)?.messageString ?? "okunamadi")
