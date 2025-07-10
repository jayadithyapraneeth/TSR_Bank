let str=`<div id="dis">
<div id="logo_div">
<img id="image" src="Picsart_24-10-02_22-19-03-595.png" />
<div id="logo_text">
<span style="font-size:2.6vw;">ONGOLE</span>
<p><span
style="font-size:2.5vw; color:dodgerblue;">T</span>REASURE <span style="font-size:2vw;">S</span>AVINGS <span style="font-size:2vw; color:dodgerblue;">R</span>GUKT</p>
</div>
</div>

<form action='depositandwithdrawpage' method='post'>
<div style="border:none;" id="field">
<table cellpadding="0" cellspacing="0">
<tr>
<td colspan="2" style="text-align:center; font-size:1.5vw; font-family:Roboto;"><span style="text-decoration:underline;">select your option!</span></td>
</tr>
<tr>
<td>
<button onclick="withdraw_fun()" style="border:none; margin-left:1.5vw; background-color:transparent; color:dodgerblue; font-size:2.4vw; font-weight:bold; font-family:Roboto;" id="withdraw">Withdraw</button>
</td>
<td>
<button onclick="deposit_fun()" style="border:none; margin-left:6vw;background-color:transparent; color:white; font-size:1.7vw; font-weight:bold; font-family:Roboto;" id="deposit">Deposit</button>
</td>
</tr>
</table>

<table cellpadding="0" cellspacing="20">
<tr>
</td>
</tr>
<tr>
<td class="cat">Acc. no</td>
<td><span style="font-weight:bold; font-size:1.5vw;">: </span><input name='accountno' type="tel" maxlength="16" minlength="16" required /></td>
</tr>

<tr>
<td class="cat">Amount</td>
<td><span style="font-weight:bold; font-size:1.5vw;">: </span><input name='amount' type="tel" step="100" required /></td>
</tr>

<tr>
<td class="cat">Enter PIN</td>
<td><span style="font-weight:bold; font-size:1.5vw;">: </span><input name='password' type="password" required /></td>
</tr>
</table>

<table style="width:30vw;" cellpadding="0" cellspacing="0" >
<tr>
<td colspan="2" style="text-align:center;">
<input name='category' type="submit" id="form_sub" />
</td>
</tr>
</table>

</div>
</form>
</div>

</div>`
document.write(str);
function deposit_fun()
{
	deposit.style.fontSize="2.4vw";
	deposit.style.color="dodgerblue";
	withdraw.style.fontSize="1.7vw";
	withdraw.style.color="white";
	form_sub.value="Deposit";
}
function withdraw_fun()
{
	withdraw.style.fontSize="2.4vw";
	withdraw.style.color="dodgerblue";
	deposit.style.fontSize="1.7vw";
	deposit.style.color="white";
	form_sub.value="Withdraw";
}