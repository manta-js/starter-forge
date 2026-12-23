"use client"
import {ArrowRight} from "lucide-react"
import {useDemo} from "@/lib/demo-store"
import {Button} from "@/components/ui/button"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import {Avatar, AvatarFallback} from "@/components/ui/avatar"
import Link from "next/link"
import {Status} from "@/components/shared"
export function BusinessAccountAction(){const demo=useDemo();return demo.mode==="mixed"?<Button variant="outline" onClick={()=>demo.setWorkspaceOpen(true)}>Open business workspace<ArrowRight /></Button>:null}
export function BusinessAdmissionStatus() {
  const demo = useDemo()
  return (
    <Card className="min-w-0 max-w-3xl shadow-none">
      <CardHeader>
        <CardTitle className="text-base">Business access requests</CardTitle>
        <CardDescription>Follow your requests to join a business workspace.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {demo.admissions.length ? (
          <ul className="divide-y">
            {demo.admissions.map(request => (
              <li key={request.id} className="space-y-2 py-4 first:pt-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="break-words text-sm font-medium">{request.name}</p>
                  <Status>{request.status}</Status>
                </div>
                {request.reason && <p className="break-words text-sm text-muted-foreground">{request.reason}</p>}
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-muted-foreground">No business access requests yet.</p>}
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" size="sm" disabled={demo.busy} onClick={() => demo.refresh()}>Refresh status</Button>
          <Button asChild size="sm"><Link href="/business-access">Business access<ArrowRight /></Link></Button>
        </div>
      </CardContent>
    </Card>
  )
}
export function BusinessIdentityAccount(){const demo=useDemo();return <>
        <div className="max-w-3xl space-y-8">
          <div className="space-y-4">
            <h2 className="text-lg font-medium">Your workspaces</h2>
            {!demo.companies.length && <p className="text-sm text-muted-foreground">No approved company workspace is available for this account.</p>}
            {demo.companies.map((company) => (
              <Button
                key={company.id}
                variant="outline"
                className="h-auto w-full justify-start gap-4 p-4 text-left"
                onClick={() => demo.switchCompany(company.id)}
              >
                <Avatar className="size-9 rounded-md">
                  <AvatarFallback className="rounded-md text-xs">{company.initials}</AvatarFallback>
                </Avatar>
                <span className="flex-1">
                  <span className="block text-sm font-medium">{company.name}</span>
                  <span className="block text-xs leading-5 font-normal text-muted-foreground">
                    Authorized workspace
                  </span>
                </span>
                <ArrowRight />
              </Button>
            ))}
          </div>
        </div>
</>}
