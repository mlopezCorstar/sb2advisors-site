		$(document).ready(function(){
			$("#html").blur(function(){
				var txt=$(this).val();
				
				if(txt=="")
				{
					$("#url").val("");
					$("#hidden").val("");
					$("#name").val("");
					$("#email").val("");
					return false;
				}
				
				var pos1=0;
				var pos2=0;
				var i=1;
				var hidden="";
				while(1)
				{
					pos1=txt.indexOf("<input",pos1);
					if(pos1<0) break;
					pos2=txt.indexOf(">",pos1+1);
					var text=txt.substr(pos1,pos2-pos1);
					
					pp=text.indexOf('type="hidden"');
					pp1=text.indexOf('type="submit"');
					
					if(pp>0)
					{
						hidden+=text+">";
					}
					if(pp<0 && pp1<0){
						pp=text.indexOf('name="');
						pp=pp+6;
						pp1=text.indexOf('"',pp+1);
						var tt=text.substr(pp,pp1-pp);
						if(i==1) $("#name").val(tt);
						else $("#email").val(tt);
						i++;
					}
					
					pos1=pos2+1;
				}
				
				pos1=txt.indexOf("<form",0);
				pos2=txt.indexOf(">",pos1+1);
				text=txt.substr(pos1,pos2-pos1);
				pp=text.indexOf('action="');
				pp=pp+8;
				pp1=text.indexOf('"',pp+1);
				var tt=text.substr(pp,pp1-pp);
				$("#url").val(tt);
				$("#hidden").val(hidden);
			});
		});
